# Reflex

Web mockup untuk Reflex, aplikasi pelatih keterampilan psikologis adaptif untuk perbandingan sosial. Dibangun dengan Next.js (App Router) dan Tailwind CSS.

## Jalankan secara lokal

```bash
npm install
npm run dev
```

Buka http://localhost:3000.

## Struktur

- `app/page.js` — merakit seluruh bagian halaman
- `components/Hero.js` — bagian pembuka
- `components/Stages.js` — penjelasan empat tahap (Recognize, Expand Perspective, Flex, Live by Values)
- `components/Demo.js` — demo interaktif bergaya kartu ponsel
- `components/Profile.js` — Personal Resilience Profile dan Adaptive Escalation Layer
- `components/SiteFooter.js` — footer

## Deploy ke Vercel

1. Push folder ini ke sebuah repo GitHub baru:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Reflex web mockup"
   git branch -M main
   git remote add origin https://github.com/<username>/<repo>.git
   git push -u origin main
   ```
2. Buka [vercel.com/new](https://vercel.com/new), pilih repo tersebut.
3. Vercel otomatis mendeteksi Next.js — biarkan semua pengaturan default, lalu klik **Deploy**.
