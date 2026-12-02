import { createClient } from "npm:@supabase/supabase-js@2";

const SESSION_TTL_SECONDS = 30 * 60;
const MAX_CONTENT_BYTES = 500_000;
const MAX_CONTENT_FIELDS = 1_000;
const MAX_FIELD_LENGTH = 10_000;

type ContentPayload = {
    values: Record<string, string>;
};

function getEnvironment(name: string): string {
    const value = Deno.env.get(name);
    if (!value) {
        throw new Error(`Missing required environment variable: ${name}`);
    }
    return value;
}

function getServiceKey(): string {
    const secretKeys = Deno.env.get("SUPABASE_SECRET_KEYS");
    if (secretKeys) {
        const keys: Record<string, string> = JSON.parse(secretKeys);
        if (keys.default) return keys.default;
    }

    return getEnvironment("SUPABASE_SERVICE_ROLE_KEY");
}

function response(
    body: unknown,
    status: number,
    origin: string,
    extraHeaders: Record<string, string> = {}
): Response {
    return new Response(JSON.stringify(body), {
        status,
        headers: {
            "Content-Type": "application/json; charset=utf-8",
            "Cache-Control": "no-store",
            "Access-Control-Allow-Origin": origin,
            "Access-Control-Allow-Headers": "authorization, content-type",
            "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
            "Vary": "Origin",
            ...extraHeaders,
        },
    });
}

function toHex(bytes: Uint8Array): string {
    return Array.from(bytes, byte => byte.toString(16).padStart(2, "0")).join("");
}

async function hmac(value: string, secret: string): Promise<string> {
    const key = await crypto.subtle.importKey(
        "raw",
        new TextEncoder().encode(secret),
        { name: "HMAC", hash: "SHA-256" },
        false,
        ["sign"]
    );
    const signature = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(value));
    return toHex(new Uint8Array(signature));
}

function constantTimeEqual(left: string, right: string): boolean {
    const leftBytes = new TextEncoder().encode(left);
    const rightBytes = new TextEncoder().encode(right);
    let difference = leftBytes.length ^ rightBytes.length;
    const length = Math.max(leftBytes.length, rightBytes.length);

    for (let index = 0; index < length; index++) {
        difference |= (leftBytes[index] ?? 0) ^ (rightBytes[index] ?? 0);
    }

    return difference === 0;
}

function createSessionToken(): string {
    const bytes = crypto.getRandomValues(new Uint8Array(32));
    return btoa(String.fromCharCode(...bytes))
        .replaceAll("+", "-")
        .replaceAll("/", "_")
        .replaceAll("=", "");
}

function getClientAddress(request: Request): string {
    return request.headers.get("cf-connecting-ip")
        ?? request.headers.get("x-real-ip")
        ?? request.headers.get("x-forwarded-for")?.split(",")[0].trim()
        ?? "unknown";
}

function getRoute(request: Request): string {
    const segments = new URL(request.url).pathname.split("/").filter(Boolean);
    const functionIndex = segments.lastIndexOf("admin-api");
    return segments[functionIndex + 1] ?? "";
}

async function readJson(request: Request): Promise<Record<string, unknown> | null> {
    try {
        const body: unknown = await request.json();
        return body && typeof body === "object" && !Array.isArray(body)
            ? body as Record<string, unknown>
            : null;
    } catch {
        return null;
    }
}

function isValidContent(value: unknown): value is ContentPayload {
    if (!value || typeof value !== "object" || Array.isArray(value)) return false;
    const values = (value as Record<string, unknown>).values;
    if (!values || typeof values !== "object" || Array.isArray(values)) return false;

    const entries = Object.entries(values);
    return entries.length <= MAX_CONTENT_FIELDS
        && entries.every(([key, text]) =>
            key.length <= 500 && typeof text === "string" && text.length <= MAX_FIELD_LENGTH
        );
}

Deno.serve(async request => {
    const allowedOrigin = getEnvironment("ADMIN_ALLOWED_ORIGIN");
    const requestOrigin = request.headers.get("origin");

    if (requestOrigin && requestOrigin !== allowedOrigin) {
        return response({ error: "Origin is not allowed." }, 403, allowedOrigin);
    }

    if (request.method === "OPTIONS") {
        return new Response(null, {
            status: 204,
            headers: {
                "Access-Control-Allow-Origin": allowedOrigin,
                "Access-Control-Allow-Headers": "authorization, content-type",
                "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
                "Vary": "Origin",
            },
        });
    }

    try {
        const supabase = createClient(
            getEnvironment("SUPABASE_URL"),
            getServiceKey(),
            { auth: { persistSession: false, autoRefreshToken: false } }
        );
        const route = getRoute(request);

        if (route === "content" && request.method === "GET") {
            const { data, error } = await supabase
                .from("site_content")
                .select("content")
                .eq("id", 1)
                .single();
            if (error) throw error;
            return response({ content: data.content }, 200, allowedOrigin);
        }

        if (route === "login" && request.method === "POST") {
            const body = await readJson(request);
            const pin = body?.pin;
            if (typeof pin !== "string" || !/^\d{6}$/.test(pin)) {
                return response({ error: "PIN tidak valid." }, 400, allowedOrigin);
            }

            const sessionSecret = getEnvironment("ADMIN_SESSION_SECRET");
            const ipHash = await hmac(`ip:${getClientAddress(request)}`, sessionSecret);
            const { data: limitRows, error: limitError } = await supabase
                .rpc("consume_admin_pin_attempt", { p_ip_hash: ipHash });
            if (limitError) throw limitError;

            const limit = Array.isArray(limitRows) ? limitRows[0] : limitRows;
            if (!limit?.allowed) {
                return response(
                    { error: "Terlalu banyak percobaan. Coba lagi nanti." },
                    429,
                    allowedOrigin,
                    { "Retry-After": String(limit?.retry_after_seconds ?? 900) }
                );
            }

            if (!constantTimeEqual(pin, getEnvironment("ADMIN_PIN"))) {
                return response({ error: "PIN salah." }, 401, allowedOrigin);
            }

            const { error: resetError } = await supabase
                .rpc("clear_admin_pin_attempts", { p_ip_hash: ipHash });
            if (resetError) throw resetError;

            const { error: cleanupError } = await supabase
                .from("admin_sessions")
                .delete()
                .lt("expires_at", new Date().toISOString());
            if (cleanupError) throw cleanupError;

            const token = createSessionToken();
            const tokenHash = await hmac(`session:${token}`, sessionSecret);
            const expiresAt = new Date(Date.now() + SESSION_TTL_SECONDS * 1000).toISOString();
            const { error: sessionError } = await supabase
                .from("admin_sessions")
                .insert({ token_hash: tokenHash, expires_at: expiresAt });
            if (sessionError) throw sessionError;

            return response({ token, expiresAt }, 200, allowedOrigin);
        }

        const token = request.headers.get("authorization")?.replace(/^Bearer\s+/i, "");
        if (!token) {
            return response({ error: "Sesi edit tidak ditemukan." }, 401, allowedOrigin);
        }

        const sessionSecret = getEnvironment("ADMIN_SESSION_SECRET");
        const tokenHash = await hmac(`session:${token}`, sessionSecret);
        const { data: session, error: sessionError } = await supabase
            .from("admin_sessions")
            .select("token_hash")
            .eq("token_hash", tokenHash)
            .gt("expires_at", new Date().toISOString())
            .maybeSingle();
        if (sessionError) throw sessionError;
        if (!session) {
            return response({ error: "Sesi edit sudah berakhir. Silakan masuk kembali." }, 401, allowedOrigin);
        }

        if (route === "admin-content" && request.method === "GET") {
            const { data, error } = await supabase
                .from("site_content")
                .select("content")
                .eq("id", 1)
                .single();
            if (error) throw error;
            return response({ content: data.content }, 200, allowedOrigin);
        }

        if (route === "admin-content" && request.method === "PUT") {
            const rawBody = await request.text();
            if (new TextEncoder().encode(rawBody).length > MAX_CONTENT_BYTES) {
                return response({ error: "Data konten terlalu besar." }, 413, allowedOrigin);
            }

            let body: unknown;
            try {
                body = JSON.parse(rawBody);
            } catch {
                return response({ error: "Format data tidak valid." }, 400, allowedOrigin);
            }
            if (!isValidContent(body)) {
                return response({ error: "Data konten tidak valid." }, 400, allowedOrigin);
            }

            const { error } = await supabase
                .from("site_content")
                .upsert({ id: 1, content: body, updated_at: new Date().toISOString() });
            if (error) throw error;
            return response({ saved: true }, 200, allowedOrigin);
        }

        if (route === "logout" && request.method === "POST") {
            const { error } = await supabase
                .from("admin_sessions")
                .delete()
                .eq("token_hash", tokenHash);
            if (error) throw error;
            return response({ loggedOut: true }, 200, allowedOrigin);
        }

        return response({ error: "Endpoint tidak ditemukan." }, 404, allowedOrigin);
    } catch (error) {
        console.error("Editor API request failed:", error);
        return response({ error: "Layanan penyimpanan sedang mengalami gangguan." }, 500, allowedOrigin);
    }
});
