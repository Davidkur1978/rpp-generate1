
# RPP Generator (Next.js + Tailwind + OpenAI)

Aplikasi untuk membantu guru membuat Rencana Pelaksanaan Pembelajaran (RPP) otomatis menggunakan ChatGPT (OpenAI). Ini adalah versi dasar (stack: Next.js + Tailwind CSS) dengan API route yang memanggil OpenAI.

## Fitur
- Form input lengkap (Identifikasi, Desain Pembelajaran, Pengalaman Belajar, Asesmen, Profil & Refleksi)
- Generate RPP via OpenAI
- Copy ke clipboard, download .txt dan .docx
- Siap di-deploy ke Vercel

## Persiapan lokal
1. Clone atau ekstrak project
2. Salin `.env.example` menjadi `.env.local` dan isi dengan `OPENAI_API_KEY`.
3. Install deps:
```bash
npm install
```
4. Jalankan development server:
```bash
npm run dev
```
Buka http://localhost:3000

## Deploy ke Vercel
1. Push repository ke GitHub (buat repo baru, push).
2. Login ke Vercel (https://vercel.com) dan import project dari GitHub.
3. Pada bagian **Environment Variables**, tambahkan:
   - `OPENAI_API_KEY` = `sk-...` (API key milikmu)
4. Deploy.

## Catatan penting
- Jangan publish `OPENAI_API_KEY` di GitHub.
- Disarankan mulai dengan model `gpt-3.5-turbo` untuk mengurangi biaya. Ganti ke `gpt-4` bila perlu dan siap biaya.

## Struktur project
- `pages/index.js` - UI form dan fungsi download
- `pages/api/generate-rpp.js` - API route yang memanggil OpenAI
- `styles/globals.css` - Tailwind base styles

Jika kamu mau, saya juga bisa bantu:
- Membuat repo GitHub langkah-demi-langkah (perintah git).
- Menuliskan panduan lengkap push & deploy (perintah git + screenshot instruksi).
