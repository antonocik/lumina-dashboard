<div align="center">

# Lumina Dashboard

Dashboard analitik keuangan untuk tim modern — dibangun dengan React, TypeScript, Vite, dan Tailwind CSS. Antarmuka berbahasa Indonesia, responsif, dengan tema terang dan gelap.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-antonocik.github.io%2Flumina--dashboard-3a63f5?style=for-the-badge&logo=githubpages&logoColor=white)](https://antonocik.github.io/lumina-dashboard/)
[![React](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-6-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-3-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-34D399?style=flat-square)](LICENSE)

[**Buka demo**](https://antonocik.github.io/lumina-dashboard/) · [Laporkan bug](https://github.com/antonocik/lumina-dashboard/issues) · [Minta fitur](https://github.com/antonocik/lumina-dashboard/issues)

</div>

![Ringkasan Lumina Dashboard pada tema terang](docs/screenshots/overview-light.png)

## Tentang

Lumina adalah dashboard demo untuk memantau pendapatan, pelanggan, trafik, dan transaksi dalam satu tempat. Seluruh data bersifat fiktif dan disimpan lokal di `src/data.ts`, sehingga proyek bisa dijalankan tanpa backend.

Fokus utamanya adalah UI yang rapi dan terasa hidup: grafik interaktif, filter yang benar-benar bekerja, command palette, serta umpan balik toast untuk setiap aksi.

## Koleksi proyek

| Proyek | Deskripsi | Demo |
| --- | --- | --- |
| **Lumina Dashboard** | Dashboard analitik keuangan — proyek ini | [Buka](https://antonocik.github.io/lumina-dashboard/) |
| **NUSA** | Studio arsitektur & interior di Jakarta | [Buka](https://antonocik.github.io/NUSA/) |
| **Nebula AI** | Studio kreatif berbasis AI: streaming jawaban, gambar, video, dan pustaka prompt | [Buka](https://antonocik.github.io/NebulaAI/) |
| **Sahabat Belajar AI** | Teman belajar bertenaga AI untuk bertanya dan berlatih | [Buka](https://antonocik.github.io/sahabat-belajar-ai/) |

## Tangkapan layar

| Tema gelap | Analitik |
| --- | --- |
| ![Ringkasan tema gelap](docs/screenshots/overview-dark.png) | ![Halaman analitik](docs/screenshots/analytics-dark.png) |

| Pelanggan | Laporan |
| --- | --- |
| ![Halaman pelanggan](docs/screenshots/customers-light.png) | ![Halaman laporan](docs/screenshots/reports-light.png) |

## Fitur

- **Tema terang & gelap** — preferensi tersimpan di `localStorage`, tanpa flash saat memuat ulang.
- **6 halaman** — Ringkasan, Analitik, Pelanggan, Transaksi, Laporan, dan Pengaturan.
- **Grafik custom SVG** — grafik pendapatan dengan tooltip dan rentang 7/30/90 hari, donut trafik interaktif, sparkline KPI, progress target, dan funnel konversi.
- **Pencarian & filter** — pencarian pelanggan, filter status dan paket, serta pencarian transaksi.
- **Command palette** — buka dengan `⌘K` / `Ctrl+K` untuk berpindah halaman tanpa mouse.
- **Toast feedback** — konfirmasi untuk ekspor, simpan profil, jadwal laporan, dan aksi lainnya.
- **Responsif** — sidebar berubah menjadi drawer di layar kecil; tabel dapat digeser horizontal.
- **Aksesibilitas** — focus ring, label ARIA, dan dukungan `prefers-reduced-motion`.

## Teknologi

| Lapisan | Pilihan |
| --- | --- |
| Framework | React 18 + TypeScript |
| Build tool | Vite 6 |
| Styling | Tailwind CSS 3 |
| Ikon | lucide-react |
| Grafik | SVG custom (tanpa library chart) |
| Deployment | GitHub Actions → GitHub Pages |

## Menjalankan secara lokal

Prasyarat: Node.js 20 atau lebih baru.

```bash
git clone https://github.com/antonocik/lumina-dashboard.git
cd lumina-dashboard
npm install
npm run dev
```

Buka `http://localhost:5173`.

Perintah lain:

```bash
npm run build     # type-check + build produksi ke dist/
npm run preview   # menyajikan hasil build di http://localhost:12000
```

## Deployment

Situs demo dideploy otomatis ke GitHub Pages setiap kali ada push ke `main` melalui [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml).

Karena GitHub Pages menyajikan proyek di sub-path `/lumina-dashboard/`, workflow mengatur `GITHUB_PAGES=true` saat build. `vite.config.ts` memakai nilai tersebut untuk menentukan `base`:

```ts
base: process.env.GITHUB_PAGES === 'true' ? '/lumina-dashboard/' : '/'
```

Build lokal tetap memakai `/` sehingga `npm run preview` berjalan normal di root.

## Struktur proyek

```
.
├── .github/workflows/deploy.yml   # build + deploy ke GitHub Pages
├── docs/screenshots/              # gambar untuk README
├── public/                        # aset statis (favicon)
├── src/
│   ├── App.tsx                    # state halaman + tema
│   ├── main.tsx                   # entry point + ToastProvider
│   ├── index.css                  # token tema + utilitas
│   ├── data.ts                    # data demo
│   └── components/
│       ├── ui.tsx                 # Button, Badge, Card, Progress, Avatar
│       ├── Sidebar.tsx
│       ├── Topbar.tsx
│       ├── Toast.tsx
│       ├── StatCard.tsx
│       ├── RevenueChart.tsx
│       ├── TrafficDonut.tsx
│       ├── TransactionsTable.tsx
│       ├── ActivityFeed.tsx
│       └── views/                 # Overview, Analytics, Customers,
│                                  # Transactions, Reports, Settings
├── index.html
├── tailwind.config.js
└── vite.config.ts
```

## Lisensi

Dirilis di bawah [MIT License](LICENSE). © 2026 antonocik.
