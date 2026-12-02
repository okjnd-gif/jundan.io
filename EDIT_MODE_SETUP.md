# Menyiapkan Mode Edit Inline

Mode edit memakai Supabase agar satu perubahan tersimpan dan terlihat oleh semua pengunjung. Situs harus di-host melalui HTTPS.

## Cara kerja

- Pengunjung biasa membaca konten dari tabel `site_content` di Supabase.
- Pemilik yang mengetahui PIN dapat membuka mode edit langsung dari halaman.
- Tombol **Simpan** menulis perubahan ke Supabase; pengunjung lain akan melihat konten terbaru saat membuka atau memuat ulang situs.
- PIN tidak disimpan di kode situs. Hanya Edge Function yang dapat memvalidasi sesi dan menulis konten.

## 1. Hubungkan situs ke Edge Function

`supabase-config.js` sudah diarahkan ke project Supabase Anda. Pastikan URL mengikuti format ini dan memakai Project Reference ID project yang benar. Function `admin-api` adalah backend privat untuk PIN dan penyimpanan; situs tidak menyediakan halaman admin terpisah.

```js
window.PORTFOLIO_EDITOR_API_URL =
    'https://PROJECT_REF.supabase.co/functions/v1/admin-api';
```

URL dan kode anon tidak diperlukan oleh situs ini. Jangan masukkan `service_role` key atau PIN ke file frontend.

## 2. Siapkan database dan secrets

Hubungkan Supabase CLI ke project, lalu jalankan migrasi:

```text
supabase login
supabase link --project-ref lvrcxbawyxgbsndyuvwc
supabase db push
```

Di Supabase Dashboard, buka **Edge Functions → Secrets** dan tambahkan:

- `ADMIN_PIN`: PIN enam digit untuk membuka mode edit.
- `ADMIN_SESSION_SECRET`: secret acak minimal 32 byte; buat nilainya secara lokal dan jangan commit.
- `ADMIN_ALLOWED_ORIGIN`: origin situs yang benar-benar dipakai pengunjung, misalnya `https://okjnd-gif.github.io` (hanya skema dan host, tanpa path atau garis miring di akhir).

`SUPABASE_URL` dan secret key Supabase disediakan oleh Supabase untuk Edge Function. Jangan pernah mengekspos secret/service role key ke browser atau GitHub. Jika secret sesi pernah dibagikan, buat secret baru dan jangan gunakan kembali nilai tersebut.

## 3. Deploy function

```text
supabase functions deploy admin-api
```

`supabase/config.toml` menonaktifkan verifikasi JWT bawaan untuk function ini karena function memakai token sesi acak sendiri. Operasi edit memvalidasi sesi di server; konten publik hanya bisa dibaca.

### Jika login menampilkan CORS dan `404 preflight`

Function belum tersedia pada URL yang dipanggil (belum dideploy, atau nama/path function tidak cocok). Kode `admin-api` sudah menjawab request `OPTIONS`; jangan mengatasi 404 dengan membuka akses tulis publik. Pastikan `admin-api` muncul sebagai **Deployed** di Supabase Dashboard → **Edge Functions**, lalu cocokkan `ADMIN_ALLOWED_ORIGIN` dengan origin situs. Setelah konfigurasi selesai, coba login lagi; jika masih gagal, periksa Project Reference ID dan origin yang dipakai situs.

Setelah deploy dan konfigurasi selesai, buka situs portofolio lalu tekan ikon pensil di navigasi. Masukkan PIN untuk mengaktifkan mode edit, ubah teks langsung pada halaman, lalu tekan **Simpan** untuk menerapkan perubahan bagi semua pengunjung. **Batalkan** membuang perubahan yang belum disimpan.

## Catatan keamanan

PIN enam digit sebagai satu-satunya faktor bukan autentikasi kuat. Implementasi membatasi percobaan gagal menjadi lima kali per alamat IP dalam jendela 15 menit dan membuat sesi edit 30 menit, tetapi PIN pendek tetap lebih mudah ditebak daripada login dengan password kuat atau passkey.
