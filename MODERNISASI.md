# Modernisasi Repository: Portofolio

Tanggal: 2026-12-12  
Branch: `modernisasi`

## Ringkasan Versi (Sebelum vs Sesudah)

| Komponen / Paket | Sebelum | Sesudah |
| :--- | :--- | :--- |
| Next.js | `15.2.1` (lockfile `15.5.27`) | `16.5.1` (Turbopack) |
| React & React DOM | `19.0.0` | `19.3.1` |
| TypeScript | `5.7.3` | `6.0.3` |
| Tailwind CSS & `@tailwindcss/postcss` | `4.0.0` | `4.3.5` |
| PostCSS | `8.5.1` | `8.5.35` |
| ESLint & `eslint-config-next` | Tidak terpasang (`next lint` interaktif) | `eslint 10.17.0` + `eslint-config-next 16.5.1` |
| `lucide-react` | `0.475.0` | `1.91.0` |
| `motion` | `12.4.7` | `15.0.2` |
| `next-themes` | `0.4.4` | `0.4.6` |
| `tailwind-merge` | `3.0.1` | `3.7.3` |
| `playwright` | `1.50.0` (di `dependencies`) | `1.66.0` (dipindah ke `devDependencies`) |
| GitHub Actions Node.js | `20` | `22` |

## Perubahan dan Alasannya

1. **Pembersihan Secret & File Scratch (`1e52dfc`)**
   - Menghapus `.mcp-auth/` (berisi token OAuth Canva MCP yang sempat ter-commit pada commit lama `b976303`) serta file scratch `canva_client.js`, JSON dump Canva, dan screenshot sementara.
   - Menambahkan `.mcp-auth/` ke `.gitignore`.
   - **Alasan:** Mencegah kebocoran kredensial sebelum repositori dibuka ke publik. *(Catatan: token lama masih ada di history git branch `main`; token harus dicabut dari akun Canva.)*

2. **Upgrade Framework & Audit Keamanan (`15fdfd1`)**
   - Upgrade Next.js ke `16.5.1`, React ke `19.3.1`, Tailwind CSS ke `4.3.5`, PostCSS ke `8.5.35`, dan Playwright ke `1.66.0` (menutup 3 kerentanan `npm audit`: 1 Critical pada `next`, 2 High pada `postcss` dan `playwright`, menjadi **0 vulnerabilities**).
   - Migrasi dari `next lint` (dihapus di Next.js 16) ke ESLint CLI (`eslint.config.mjs`) memakai preset flat `eslint-config-next/core-web-vitals` dan `eslint-config-next/typescript`.
   - Menyesuaikan `tsconfig.json` (`jsx: react-jsx`) sesuai kebutuhan Next.js 16 dan memperbarui Node.js workflow GitHub Pages ke v22.

3. **Perbaikan Bug & Kualitas Kode React 19 (`7c47acb`)**
   - Memperbaiki error ESLint `react-hooks/set-state-in-effect` di `ThemeToggle.tsx` dan `LanguageContext.tsx` dengan `useSyncExternalStore` agar hidrasi client/SSR aman tanpa render berantai.
   - Menambahkan cleanup `clearTimeout` pada `EmailCopyButton.tsx` untuk mencegah timer menggantung saat unmount.
   - Mengganti warna hardcoded dark-mode di `src/app/not-found.tsx` dengan CSS variables tema agar terbaca baik di mode terang maupun gelap.
   - Mengganti tag `<img>` di `TechLogo.tsx` dengan `next/image` (`<Image />`) dan menghapus impor/variabel tidak terpakai di beberapa komponen.

4. **Data Proyek Nyata, Section `#projects`, dan Test (`bbbff8e`)**
   - Mengganti 4 studi kasus fiktif (`StrataStream`, `ChronosDB`, `Nexus`, `Atlas`) di `src/data/projects.ts` dengan 4 proyek nyata Anda (`NuSify / Lapak Digital Mobile`, `Mango Microservices E-Commerce`, `Bulky Book Store (MVC)`, `Fake Money Hunter`) tanpa angka/klaim fiktif.
   - Menampilkan kembali komponen `ProjectsFilter` lewat `ProjectsSection` (`#projects`) di `src/app/page.tsx` dan menambahkan tautan navigasi `Projects` di `Navbar.tsx` (EN/ID).
   - Menambahkan test suite `tests/portfolio.test.mjs` (`npm test`) untuk memvalidasi integritas data, keberadaan aset gambar (`AboutMeImage.jpg`), dan respons HTTP export statis di folder `out/` (serta memastikan file CV pribadi tidak ikut ter-publish).

## Hal yang Perlu Dites Manual oleh Pemilik Repo

1. **Cabut Token Canva MCP:** Buka pengaturan aplikasi terhubung di akun Canva Anda dan cabut akses sesi OAuth lama yang sempat ter-commit di `b976303`. (Jika ingin repo ini menjadi publik dengan riwayat bersih, lakukan pembersihan history git sebelum push ke `main`.)
2. **Tampilan Visual di Browser (Desktop & Mobile):** Jalankan `npm run dev` lalu periksa langsung layout Light/Dark theme, toggle bahasa EN/ID, filter kategori proyek, drawer menu mobile, dan halaman `/projects/<slug>` + `/404`.
3. **Verifikasi Gambar Profil (dan CV Opsional Tanpa Nomor Pribadi):** Pastikan foto di `public/images/AboutMeImage.jpg` sesuai sebelum deploy; fitur Download CV sengaja dinonaktifkan (`cvUrl: undefined`) dan file PDF CV dihapus karena berisi nomor HP pribadi.
4. **Screenshot untuk README:** Ambil screenshot aktual halaman utama (Light & Dark), section Projects, dan halaman Case Study untuk menggantikan placeholder di `README.md`.
