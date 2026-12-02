create table if not exists public.site_content (
    id integer primary key default 1 check (id = 1),
    content jsonb not null default '{"values": {}}'::jsonb,
    updated_at timestamptz not null default now()
);

insert into public.site_content (id, content)
values (1, '{"values": {}}'::jsonb)
on conflict (id) do nothing;

create table if not exists public.admin_pin_attempts (
    ip_hash text primary key,
    window_started_at timestamptz not null default now(),
    attempt_count integer not null default 0,
    blocked_until timestamptz
);

create table if not exists public.admin_sessions (
    token_hash text primary key,
    expires_at timestamptz not null,
    created_at timestamptz not null default now()
);

alter table public.site_content enable row level security;
alter table public.admin_pin_attempts enable row level security;
alter table public.admin_sessions enable row level security;

revoke all on public.site_content, public.admin_pin_attempts, public.admin_sessions
    from anon, authenticated;
grant select, insert, update, delete on public.site_content to service_role;
grant select, insert, update, delete on public.admin_pin_attempts to service_role;
grant select, insert, update, delete on public.admin_sessions to service_role;

create or replace function public.consume_admin_pin_attempt(p_ip_hash text)
returns table (allowed boolean, retry_after_seconds integer)
language plpgsql
security definer
set search_path = ''
as $$
declare
    v_attempt_count integer;
    v_blocked_until timestamptz;
begin
    insert into public.admin_pin_attempts as attempts (
        ip_hash,
        window_started_at,
        attempt_count,
        blocked_until
    )
    values (p_ip_hash, now(), 1, null)
    on conflict (ip_hash) do update
    set
        window_started_at = case
            when attempts.window_started_at <= now() - interval '15 minutes' then now()
            else attempts.window_started_at
        end,
        attempt_count = case
            when attempts.window_started_at <= now() - interval '15 minutes' then 1
            else attempts.attempt_count + 1
        end,
        blocked_until = case
            when attempts.blocked_until > now() then attempts.blocked_until
            when attempts.window_started_at <= now() - interval '15 minutes' then null
            when attempts.attempt_count + 1 >= 5 then now() + interval '15 minutes'
            else null
        end
    returning attempts.attempt_count, attempts.blocked_until
    into v_attempt_count, v_blocked_until;

    return query
    select
        v_blocked_until is null or v_blocked_until <= now(),
        case
            when v_blocked_until > now()
                then greatest(1, ceil(extract(epoch from (v_blocked_until - now())))::integer)
            else 0
        end;
end;
$$;

create or replace function public.clear_admin_pin_attempts(p_ip_hash text)
returns void
language sql
security definer
set search_path = ''
as $$
    delete from public.admin_pin_attempts where ip_hash = p_ip_hash;
$$;

revoke all on function public.consume_admin_pin_attempt(text) from public, anon, authenticated;
revoke all on function public.clear_admin_pin_attempts(text) from public, anon, authenticated;
grant execute on function public.consume_admin_pin_attempt(text) to service_role;
grant execute on function public.clear_admin_pin_attempts(text) to service_role;
