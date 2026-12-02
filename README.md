# Linkuage

> Speak casually. Sound professionally.

Linkuage adalah platform AI language transformation yang membantu pengguna mengubah bahasa sehari-hari, informal, slang, atau campuran Indonesia–Inggris menjadi komunikasi yang lebih jelas, rapi, dan profesional.

## Fitur

- 🤖 AI-powered language style transfer (bukan sekadar terjemahan)
- 🌏 Mendukung Bahasa Indonesia, English, dan campuran
- 📋 4 Konteks: General, Academic, Organization, Career
- ⚙️ 3 Mode: LinkedIn, Corporate, Formal
- ✨ 3 Alternatif hasil: Natural, Professional, Extra Corporate
- 🔒 Tanpa akun, tanpa menyimpan teks
- 🌙 Dark/Light mode
- 📱 Fully responsive (mobile + desktop)
- 💝 Donasi sukarela via QRIS

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Buat file `.env.local`

```bash
cp .env.example .env.local
```

Isi `GEMINI_API_KEY` dengan API key dari [Google AI Studio](https://aistudio.google.com/).

### 3. Jalankan development server

```bash
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000)

## Environment Variables

| Variable | Deskripsi | Default |
|----------|-----------|---------|
| `GEMINI_API_KEY` | API key untuk Gemini AI | Wajib diisi |
| `DAILY_LIMIT` | Batas request harian per user | `10` |

## Deployment ke Vercel

1. Push ke GitHub
2. Import project di [vercel.com](https://vercel.com)
3. Set environment variable `GEMINI_API_KEY` di dashboard Vercel
4. Deploy!

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS
- **Language**: TypeScript
- **AI**: Google Gemini API
- **Hosting**: Vercel
