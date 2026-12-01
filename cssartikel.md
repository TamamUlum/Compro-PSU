# Audit CSS Halaman Detail Artikel (`/artikel/kemenhub-dan-psu-perkuat-layanan-pengujian-dan-sertifikasi-publik`)

Dokumen ini berisi hasil audit menyeluruh terhadap seluruh aturan CSS (halaman khusus, komponen, dan stylesheet global) yang memengaruhi halaman `/artikel/kemenhub-dan-psu-perkuat-layanan-pengujian-dan-sertifikasi-publik`.

---

## Sumber File yang Diaudit

| Peran | Path File | Cakupan |
| :--- | :--- | :--- |
| **Komponen Halaman** | `company-profile/src/pages/ArtikelDetail.jsx` | Struktur DOM halaman detail artikel (baris 1–263) |
| **Komponen Header** | `company-profile/src/components/PageHeader.jsx` | Banner judul halaman & breadcrumb (baris 1–138) |
| **Stylesheet Halaman** | `company-profile/src/pages/Artikel.css` | Selector `.news-detail*` dan breakpoint `640px` (baris 265–417, 773–775) |
| **Stylesheet Header** | `company-profile/src/components/PageHeader.css` | Selector `.page-header*` dan breakpoint `768px`, `480px` (baris 1–184) |
| **Stylesheet Global** | `company-profile/src/index.css` | Variabel `:root`, reset `#root`, `html`/`body`, `h1`, `h2`, `p` (baris 18–172) |

> **Catatan:** Komponen `ArtikelDetail.jsx` tidak merender elemen `<table>`, sehingga aturan CSS tabel global/komponen lain tidak aktif pada halaman ini.

---

## 1. Ringkasan Temuan Utama

1. **Pergeseran Skala `rem` Global di Breakpoint `1024px` (`company-profile/src/index.css` baris 18–31):**  
   `:root` menetapkan `font: 18px/145% var(--sans)` pada desktop dan turun menjadi `font-size: 16px` pada `@media (max-width: 1024px)`. Karena seluruh tipografi `.news-detail*` di `Artikel.css` menggunakan satuan `rem` (`0.96rem`, `1.35rem`, `0.9rem`, dst.), seluruh ukuran teks artikel mengecil secara serentak sebesar ~11% tepat di lebar `1024px`.
2. **Ketergantungan pada `!important` untuk Melawan Aturan Global (`index.css` baris 74–98, `Artikel.css` baris 317–401, `PageHeader.css` baris 54–65):**  
   Aturan `h1` (`56px`) dan `h2` (`24px`) tanpa *scoping* di `index.css` memaksa `.news-detail__title`, `.news-detail__about h2`, dan `.page-header__title` memakai `!important` pada `margin`, `font-size`, `font-weight`, `line-height`, dan `color`.
3. **Ketidakselarasan Lebar Kontainer Header vs Konten Artikel (`PageHeader.css` baris 42–100 vs `Artikel.css` baris 275–278):**  
   `.page-header__inner` dan `.page-header__breadcrumb-list` dibatasi `var(--site-max-width, 1200px)`, sedangkan `.news-detail__container` memakai `max-width: 920px`. Pada layar `> 960px`, garis tepi kiri judul/breadcrumb header tidak sejajar secara vertikal dengan kolom artikel.
4. **Padding Horizontal Ganda di Mobile pada `PageHeader` (`PageHeader.css` baris 42–184):**  
   Pada `<= 768px` dan `<= 480px`, `.page-header` dan `.page-header__breadcrumb-box` menambah `padding` horizontal (`16px` / `12px`), sementara *child* `.page-header__inner` dan `.page-header__breadcrumb-list` masih menghitung `width: min(100% - 2 * var(--site-gutter, 24px), ...)`, sehingga area teks header terdorong masuk dua kali.
5. **Konflik `text-align: justify` Global pada Paragraf di Layar Sempit (`index.css` baris 100–128, `Artikel.css` baris 368–375):**  
   Aturan global `article p` / `.news-detail p` / `.news-detail__body p` memaksa rata kanan-kiri pada semua paragraf di desktop maupun mobile, yang berisiko menciptakan celah antarkata lebar (*word rivers*) di layar sempit.

---

## 2. Rincian Audit per Kategori

### A. Tata Letak & Kontainer

- **Wrapper & Kontainer Utama (`Artikel.css` baris 265–278):**
  - `.news-detail`: `width: 100%; box-sizing: border-box; text-align: left;` — menetralkan `text-align: center` dari `#root` (`index.css` baris 67).
  - `.news-detail__container`: `max-width: 920px; margin: 0 auto;` — membentuk tata letak satu kolom terpusat.
- **Header & Breadcrumb (`PageHeader.css` baris 3–52, 87–100):**
  - `.page-header-shell--full-width`: melebar keluar container induk dengan `width: calc(100% + 2 * var(--psu-gutter, clamp(20px, 5vw, 96px))); margin-left: calc(-1 * var(--psu-gutter, clamp(20px, 5vw, 96px)));`.
  - `.page-header__inner` & `.page-header__breadcrumb-list`: dibatasi `width: min(100% - 2 * var(--site-gutter, 24px), var(--site-max-width, 1200px));`.
  - Karena `PageHeader` berbatas `1200px` sedangkan `.news-detail__container` berbatas `920px`, tepi kiri konten header lebih lebar `140px` di tiap sisi pada viewport `>= 1248px`.
- **Flexbox Metadata & Tag (`Artikel.css` baris 326–353):**
  - `.news-detail__meta-bar`: `display: flex; flex-wrap: wrap; align-items: center; gap: 24px;`
  - `.news-detail__tags`: `display: flex; flex-wrap: wrap; gap: 8px;`
  - Keduanya mendukung *wrapping* otomatis di layar kecil.
- **Overflow Horizontal & Vertikal (`index.css` baris 149–161, `Artikel.css` baris 298–315):**
  - `html, body` menetapkan `overflow-x: clip; overflow-wrap: break-word;` serta `img, picture, video, canvas { max-width: 100%; }`, sehingga tidak terjadi scrollbar horizontal pada halaman utama.
  - `.news-detail__hero-wrap` menjaga proporsi gambar dengan `aspect-ratio: 16 / 9; max-height: 440px; overflow: hidden;`, dan `.news-detail__hero-img` memakai `width: 100%; height: 100%; object-fit: cover;`.

### B. Tipografi

- **Font Family:**
  - Global `:root` (`index.css` baris 18) menggunakan `var(--sans)`, sedangkan `.news-detail` (`Artikel.css` baris 270) dan `.page-header` (`PageHeader.css` baris 24) menetapkan `"Public Sans", "Segoe UI", system-ui, -apple-system, sans-serif`.
- **Hierarki Ukuran, Ketebalan, Line-Height, & Letter-Spacing:**
  - **Root (`index.css` baris 18–30):** `18px / 145%`, `letter-spacing: 0.18px` (turun ke `16px` di `<= 1024px`).
  - **Judul Banner (`PageHeader.css` baris 54–65):** `clamp(1.5rem, 3.7vw, 2.85rem) !important`, `font-weight: 600 !important`, `line-height: 1.15 !important`, `letter-spacing: 0.01em !important`.
  - **Link Kembali (`Artikel.css` baris 285–287):** `0.9rem`, `font-weight: 600`.
  - **Judul Artikel (`Artikel.css` baris 317–324):** `clamp(1.55rem, 2.8vw, 2.15rem) !important`, `font-weight: 700 !important`, `line-height: 1.3 !important`, `letter-spacing: -0.015em !important`.
  - **Meta Info (`Artikel.css` baris 354–366):** `0.86rem`, `strong` `font-weight: 600`.
  - **Paragraf Isi (`Artikel.css` baris 368–375):** `0.96rem`, `line-height: 1.78`, `text-align: justify`.
  - **Subjudul Tentang (`Artikel.css` baris 383–388):** `1.35rem !important`, `font-weight: 700 !important`.
  - **Paragraf Tentang (`Artikel.css` baris 390–395):** `0.93rem`, `line-height: 1.72`.
  - **Blok Kontak (`Artikel.css` baris 397–402):** `0.9rem`, `line-height: 1.85`.
  - **Tag Pill (`Artikel.css` baris 333–342):** `0.76rem`, `font-weight: 600`.
- **Catatan Semantik:** `ArtikelDetail.jsx` merender dua elemen `<h1>` pada halaman yang sama: satu di `PageHeader` (baris 125–131) dan satu lagi di `.news-detail__title` (baris 152).

### C. Spasi (Spacing)

- **Wrapper Konten (`.news-detail`):** `padding: 36px clamp(20px, 5vw, 72px) 88px;`.
- **Ritme Margin & Padding Antar Elemen:**
  - `.news-detail__back`: `margin-bottom: 20px`
  - `.news-detail__hero-wrap`: `margin: 0 0 26px`
  - `.news-detail__title`: `margin: 0 0 18px !important`
  - `.news-detail__meta-bar`: `padding: 12px 0 22px; margin-bottom: 26px;`
  - `.news-detail__body p`: `margin: 0 0 18px`
  - `.news-detail__about`: `margin-top: 38px; padding-top: 28px;`
  - `.news-detail__about h2`: `margin: 0 0 12px !important`
  - `.news-detail__about p`: `margin: 0 0 14px`
  - `.news-detail__contact`: `margin-top: 28px`
  - `.news-detail__tags`: `gap: 8px; margin-bottom: 20px;`
- **Catatan Spasi di JSX (`ArtikelDetail.jsx` baris 249):** Terdapat elemen `<br />` di dalam `.news-detail__contact` tepat sebelum `.news-detail__tags`, dan `margin-bottom: 20px` pada `.news-detail__tags` menambah jarak ekstra di bagian akhir sebelum `padding-bottom: 88px` dari `.news-detail`.

### D. Gaya Visual & Responsivitas

- **Palet Warna & Skema Warna:**
  - `index.css` baris 20 & 33–51 mendefinisikan `color-scheme: light dark;` dan variabel `@media (prefers-color-scheme: dark)`. Namun `.news-detail`, `#root`, dan `body` mengunci warna terang (`#ffffff` / `#fff`, `#1e293b`, `#0f172a`, `#334155`, `#475569`, `#e2e8f0`, `#f1f5f9`, `#0284c7`).
- **Border, Radius, Shadow:**
  - `.news-detail__hero-wrap`: `border-radius: 12px; background: #f1f5f9; box-shadow: 0 4px 20px rgba(15, 23, 42, 0.06);`
  - `.news-detail__meta-bar`: `border-bottom: 1px solid #e2e8f0;`
  - `.news-detail__about`: `border-top: 1px solid #e2e8f0;`
  - `.news-detail__tag-pill`: `border-radius: 999px; background: #e2e8f0;`
- **Perilaku Antar Breakpoint (`@media`):**
  - `<= 1024px` (`index.css` baris 28–30): `:root` `font-size: 16px` memengaruhi seluruh nilai `rem`.
  - `<= 768px` (`PageHeader.css` baris 139–163): `min-height: 220px`, `.page-header` `padding: 36px 16px 24px`, `.page-header__breadcrumb-box` `padding: 10px 16px`, `.page-header__title` `clamp(1.2rem, 5.0vw, 1.9rem) !important`.
  - `<= 640px` (`Artikel.css` baris 773–775): `.news-detail__hero-wrap { max-height: 260px; }`. Pada lebar `462px–640px`, tinggi gambar tertahan di `260px` (sedikit lebih pendek dari rasio murni `16:9`), namun tetap rapi berkat `object-fit: cover`.
  - `<= 480px` (`PageHeader.css` baris 165–184): `min-height: 190px`, `.page-header` `padding: 28px 12px 20px`, `.page-header__breadcrumb-box` `padding: 8px 12px`, `.page-header__title` `clamp(1.0rem, 5.5vw, 1.4rem) !important`.

### E. Konflik & Cascading

- **Aturan Global Bocor ke Halaman Artikel (`index.css`):**
  - `h1` (`font-size: 56px; margin: 32px 0;`) dan `h2` (`font-size: 24px; margin: 0 0 8px;`) tanpa *class scoping* memicu perang spesifisitas yang diselesaikan dengan `!important` di `Artikel.css` dan `PageHeader.css`.
  - `article p, ..., .news-detail p, .news-detail__body p` (`index.css` baris 107–128) menerapkan `text-align: justify; text-justify: inter-word;` ke seluruh paragraf di dalam `<article className="news-detail">`, termasuk `.news-detail__about p`.
  - `#root` ditulis dua kali di `index.css` (baris 63–72 dan baris 167–172); `text-align: center` dari deklarasi pertama tetap bertahan hingga ditimpa oleh `.news-detail { text-align: left; }`.

---

## 3. Kode CSS Terkait (Verbatim dari Sumber)

### 3.1 `company-profile/src/index.css` (Baris 18–128 & 145–172)

```css
/* Baris 18-128 */
:root {
  font: 18px/145% var(--sans);
  letter-spacing: 0.18px;
  color-scheme: light dark;
  color: var(--text);
  background: var(--bg);
  font-synthesis: none;
  text-rendering: optimizeLegibility;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;

  @media (max-width: 1024px) {
    font-size: 16px;
  }
}

@media (prefers-color-scheme: dark) {
  :root {
    --text: #9ca3af;
    --text-h: #f3f4f6;
    --bg: #16171d;
    --border: #2e303a;
    --code-bg: #1f2028;
    --accent: #c084fc;
    --accent-bg: rgba(192, 132, 252, 0.15);
    --accent-border: rgba(192, 132, 252, 0.5);
    --social-bg: rgba(47, 48, 58, 0.5);
    --shadow:
      rgba(0, 0, 0, 0.4) 0 10px 15px -3px, rgba(0, 0, 0, 0.25) 0 4px 6px -2px;
  }

  #social .button-icon {
    filter: invert(1) brightness(2);
  }
}

*,
*::before,
*::after {
  box-sizing: border-box;
}

body {
  margin: 0;
}

#root {
  width: 100%;
  max-width: 100%;
  margin: 0 auto;
  text-align: center;
  min-height: 100svh;
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
}

h1,
h2 {
  font-family: var(--heading);
  font-weight: 500;
  color: var(--text-h);
}

h1 {
  font-size: 56px;
  letter-spacing: -1.68px;
  margin: 32px 0;
  @media (max-width: 1024px) {
    font-size: 36px;
    margin: 20px 0;
  }
}
h2 {
  font-size: 24px;
  line-height: 118%;
  letter-spacing: -0.24px;
  margin: 0 0 8px;
  @media (max-width: 1024px) {
    font-size: 20px;
  }
}

p {
  margin: 0;
  text-align: justify;
  text-justify: inter-word;
}

/* Default paragraph justification across components & prose */
article p,
section p,
main p,
.site-container p,
.prose p,
.service-landing p,
.service-detail p,
.keluhan-banding p,
.ruang-lingkup p,
.tipe-1b p,
.tipe-5 p,
.news-detail p,
.news-detail__body p,
.news-card p,
.profile p,
.profile-section p,
.about-showcase p,
.client-hero p,
.client-desc p {
  text-align: justify;
  text-justify: inter-word;
}
```

```css
/* Baris 145-172 */
* {
  box-sizing: border-box;
}

html,
body {
  margin: 0;
  padding: 0;
  width: 100%;
  background: #fff;
  overflow-x: clip;
  overflow-wrap: break-word;
}

img, picture, video, canvas {
  max-width: 100%;
}

button, input, select, textarea {
  max-width: 100%;
}

#root {
  margin: 0;
  padding: 0;
  width: 100%;
  background: #fff;
}
```

---

### 3.2 `company-profile/src/components/PageHeader.css` (Baris 1–184)

```css
@import url("https://fonts.googleapis.com/css2?family=Public+Sans:wght@400;500;600;700;800&display=swap");

.page-header-shell {
  width: 100%;
}

.page-header-shell--full-width {
  width: calc(100% + 2 * var(--psu-gutter, clamp(20px, 5vw, 96px)));
  margin-left: calc(-1 * var(--psu-gutter, clamp(20px, 5vw, 96px)));
}

.page-header {
  position: relative;
  width: 100%;
  min-height: 340px;
  background-image: url("/bg_header.jpg");
  background-size: cover;
  background-position: center 35%;
  background-repeat: no-repeat;
  display: flex;
  align-items: flex-end;
  padding: 64px 0 28px;
  box-sizing: border-box;
  font-family: "Public Sans", "Segoe UI", system-ui, -apple-system, sans-serif;
  overflow: hidden;
}

.page-header__overlay {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(90deg,
      rgba(6, 29, 70, 0.84) 0%,
      rgba(10, 43, 96, 0.56) 46%,
      rgba(12, 48, 104, 0.14) 100%),
    linear-gradient(180deg,
      rgba(6, 25, 60, 0.18) 0%,
      rgba(6, 25, 60, 0.52) 100%);
  pointer-events: none;
}

.page-header__inner {
  position: relative;
  z-index: 1;
  width: min(100% - 2 * var(--site-gutter, 24px), var(--site-max-width, 1200px));
  max-width: var(--site-max-width, 1200px);
  margin: 0 auto;
  display: flex;
  align-items: flex-end;
  text-align: left;
  box-sizing: border-box;
}

.page-header__title {
  margin: 0 !important;
  color: #ffffff !important;
  font-family: "Public Sans", "Segoe UI", system-ui, sans-serif !important;
  font-size: clamp(1.5rem, 3.7vw, 2.85rem) !important;
  font-weight: 600 !important;
  line-height: 1.15 !important;
  letter-spacing: 0.01em !important;
  text-transform: capitalize;
  text-shadow: 0 4px 18px rgba(0, 0, 0, 0.28);
  overflow-wrap: break-word;
}

.page-header__breadcrumb-box {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  width: 100%;
  padding: 10px 0;
  box-sizing: border-box;
}

.page-header__breadcrumb-box::before {
  position: absolute;
  z-index: -1;
  inset: -10px;
  background-image: url("/bg_header.jpg");
  background-position: center 80%;
  background-size: cover;
  content: "";
  filter: brightness(0.55) blur(10px);
}

.page-header__breadcrumb-list {
  width: min(100% - 2 * var(--site-gutter, 24px), var(--site-max-width, 1200px));
  max-width: var(--site-max-width, 1200px);
  margin: 0 auto;
  list-style: none;
  padding: 0;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  font-size: clamp(0.75rem, 1.1vw, 0.95rem);
  font-weight: 400;
  color: #ffffff;
}

.page-header__breadcrumb-item {
  display: inline-flex;
  align-items: center;
  gap: 12px;
}

.page-header__crumb-link {
  color: rgba(255, 255, 255, 0.95);
  text-decoration: none;
  cursor: pointer;
  transition: color 0.15s ease, text-decoration-color 0.15s ease;
}

.page-header__crumb-link:hover {
  color: #ffffff;
  text-decoration: underline;
  text-underline-offset: 4px;
}

.page-header__crumb-link--current {
  color: #ffffff;
  font-weight: 600;
}

/* Item sub menu induk yang tidak memiliki file halaman sendiri (tidak bisa diklik) */
.page-header__crumb-text {
  color: rgba(255, 255, 255, 0.78);
  cursor: default;
  user-select: none;
}

.page-header__crumb-sep {
  color: rgba(255, 255, 255, 0.85);
  font-weight: 400;
  user-select: none;
}

@media (max-width: 768px) {
  .page-header {
    min-height: 220px;
    padding: 36px 16px 24px;
  }

  .page-header__title {
    font-size: clamp(1.2rem, 5.0vw, 1.9rem) !important;
    word-break: break-word;
  }

  .page-header__breadcrumb-box {
    padding: 10px 16px;
  }

  .page-header__breadcrumb-list {
    gap: 6px 8px;
    font-size: 0.88rem;
  }

  .page-header__breadcrumb-item {
    gap: 8px;
    word-break: break-word;
  }
}

@media (max-width: 480px) {
  .page-header {
    min-height: 190px;
    padding: 28px 12px 20px;
  }

  .page-header__title {
    font-size: clamp(1.0rem, 5.5vw, 1.4rem) !important;
    word-break: break-word;
  }

  .page-header__breadcrumb-box {
    padding: 8px 12px;
  }

  .page-header__breadcrumb-list {
    font-size: 0.82rem;
    overflow-wrap: break-word;
  }
}
```

---

### 3.3 `company-profile/src/pages/Artikel.css` (Baris 265–417 & 773–775)

```css
/* Baris 265-417 */
.news-detail {
  width: 100%;
  background: #ffffff;
  padding: 36px clamp(20px, 5vw, 72px) 88px;
  box-sizing: border-box;
  font-family: "Public Sans", "Segoe UI", system-ui, -apple-system, sans-serif;
  color: #1e293b;
  text-align: left;
}

.news-detail__container {
  max-width: 920px;
  margin: 0 auto;
}

.news-detail__back {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 20px;
  color: #0284c7;
  font-size: 0.9rem;
  font-weight: 600;
  text-decoration: none;
  transition: color 0.15s ease, transform 0.15s ease;
}

.news-detail__back:hover {
  color: #0369a1;
  transform: translateX(-3px);
}

/* Pembatasan ukuran & penyeragaman rasio (16:9) untuk semua gambar artikel */
.news-detail__hero-wrap {
  margin: 0 0 26px;
  width: 100%;
  aspect-ratio: 16 / 9;
  max-height: 440px;
  border-radius: 12px;
  overflow: hidden;
  background: #f1f5f9;
  box-shadow: 0 4px 20px rgba(15, 23, 42, 0.06);
}

.news-detail__hero-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  display: block;
}

.news-detail__title {
  margin: 0 0 18px !important;
  font-size: clamp(1.55rem, 2.8vw, 2.15rem) !important;
  font-weight: 700 !important;
  line-height: 1.3 !important;
  color: #0f172a !important;
  letter-spacing: -0.015em !important;
}

.news-detail__tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 20px;
}

.news-detail__tag-pill {
  display: inline-flex;
  align-items: center;
  padding: 5px 12px;
  border-radius: 999px;
  background: #e2e8f0;
  color: #1e293b;
  font-size: 0.76rem;
  font-weight: 600;
}

.news-detail__meta-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 24px;
  padding: 12px 0 22px;
  border-bottom: 1px solid #e2e8f0;
  margin-bottom: 26px;
}

.news-detail__created,
.news-detail__author {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: #475569;
  font-size: 0.86rem;
}

.news-detail__author strong {
  color: #0f172a;
  font-weight: 600;
}

.news-detail__body p {
  margin: 0 0 18px;
  font-size: 0.96rem;
  line-height: 1.78;
  color: #1e293b;
  text-align: justify;
  text-justify: inter-word;
}

.news-detail__about {
  margin-top: 38px;
  padding-top: 28px;
  border-top: 1px solid #e2e8f0;
}

.news-detail__about h2 {
  margin: 0 0 12px !important;
  font-size: 1.35rem !important;
  font-weight: 700 !important;
  color: #0f172a !important;
}

.news-detail__about p {
  margin: 0 0 14px;
  font-size: 0.93rem;
  line-height: 1.72;
  color: #334155;
}

.news-detail__contact {
  margin-top: 28px;
  font-size: 0.9rem;
  line-height: 1.85;
  color: #1e293b;
}

.news-detail__contact strong {
  display: block;
  margin-bottom: 4px;
  color: #0f172a;
}

.news-detail__contact a {
  color: #0284c7;
  text-decoration: none;
}

.news-detail__contact a:hover {
  text-decoration: underline;
}
```

```css
/* Baris 773-775 (di dalam @media (max-width: 640px)) */
@media (max-width: 640px) {
  .news-detail__hero-wrap {
    max-height: 260px;
  }
}
```

---

## 4. Daftar Anomali, Ketidakkonsistenan, & Potensi Bug Visual

| No | Temuan & Lokasi | Urgensi | Dampak Visual / Teknis | Saran Perbaikan |
| :--- | :--- | :---: | :--- | :--- |
| 1 | **Pergeseran Root `font-size` (`18px` → `16px`) di `<= 1024px`** (`index.css` baris 18–31) | **Tinggi** | Seluruh elemen berbasis `rem` di `.news-detail` ikut menyusut mendadak pada viewport tablet (`1024px`), termasuk `.news-detail__title` dan `.news-detail__body p`. | Pertahankan `font-size` `:root` konstan (`16px`), atau terapkan scaling responsif langsung pada kelas komponen terkait agar perubahan ukuran tidak melompat secara global. |
| 2 | **Padding Horizontal Ganda di Mobile pada `PageHeader`** (`PageHeader.css` baris 42–184) | **Tinggi** | Pada `<= 768px` dan `<= 480px`, `.page-header` memberi padding `16px`/`12px`, lalu `.page-header__inner` di dalamnya memotong lebar lagi sebesar `2 * var(--site-gutter, 24px)`. Ruang teks judul/breadcrumb di mobile menjadi terlalu sempit. | Hapus pengurangan `--site-gutter` pada `.page-header__inner` dan `.page-header__breadcrumb-list` saat `<= 768px`, atau serahkan pengaturan gutter horizontal ke satu elemen saja. |
| 3 | **Ketidaksejajaran `max-width` Header (`1200px`) vs Artikel (`920px`)** (`PageHeader.css` baris 42–52 vs `Artikel.css` baris 275–278) | **Sedang** | Di layar lebar (`> 960px`), garis kiri judul header dan breadcrumb tidak sejajar vertikal dengan tombol "Kembali ke Artikel" dan kolom konten `.news-detail__container`. | Samakan lebar kontainer atau buat varian `PageHeader` khusus halaman artikel bila keselarasan grid vertikal dengan kolom `920px` diinginkan. |
| 4 | **`text-align: justify` Global di Layar Sempit** (`index.css` baris 107–128, `Artikel.css` baris 368–375) | **Sedang** | Pada viewport mobile (`< 480px`), `text-align: justify` pada `.news-detail__body p` dan `.news-detail__about p` berpotensi menimbulkan celah antarkata yang lebar (*word rivers*). | Tambahkan `@media (max-width: 640px)` dengan `text-align: left;` untuk `.news-detail__body p` dan `.news-detail__about p`. |
| 5 | **Ketergantungan pada `!important` Akibat Aturan Global `h1`/`h2`** (`index.css` baris 74–98, `Artikel.css` baris 317–401) | **Sedang** | Menyulitkan pemeliharaan dan *override* lanjutan karena `.news-detail__title`, `.news-detail__about h2`, dan `.page-header__title` mengunci properti dengan `!important`. | Bungkus aturan bawaan `h1`/`h2` di `index.css` ke dalam `@layer base` atau class khusus agar selector komponen dapat menimpanya secara alami tanpa `!important`. |
| 6 | **Spasi `<br />` di JSX & `margin-bottom` pada `.news-detail__tags`** (`ArtikelDetail.jsx` baris 249, `Artikel.css` baris 326–331) | **Rendah** | Pemisah antara teks kontak dan `.news-detail__tags` memakai `<br />` di JSX, dan `.news-detail__tags` tetap membawa `margin-bottom: 20px` di ujung kontainer (menumpuk dengan `padding-bottom: 88px` milik `.news-detail`). | Ganti `<br />` dengan `margin-top` pada `.news-detail__tags` dan set `margin-bottom: 0` bila selalu berada di posisi paling bawah. |
| 7 | **Deklarasi `:root { color-scheme: light dark }` Tidak Sinkron** (`index.css` baris 20–51) | **Rendah** | `index.css` menyiapkan variabel dark mode, namun `#root`, `body`, dan `.news-detail` semuanya hardcode `#fff`/`#ffffff`. Pada OS dark mode, kontrol native browser (seperti scrollbar) mengikuti skema gelap sementara halaman tetap terang. | Gunakan `color-scheme: light;` jika website memang didesain khusus *light mode*. |
| 8 | **Duplikasi Elemen `<h1>` (Header + Judul Artikel)** (`ArtikelDetail.jsx` baris 125–131 & 152) | **Rendah** | `PageHeader` merender `<h1>` dan `.news-detail__title` juga memakai `<h1>` dengan teks judul yang sama persis. Secara semantik & aksesibilitas terdapat dua `<h1>` identik. | Pertahankan `<h1>` hanya pada salah satu elemen (misalnya jadikan judul di `PageHeader` atau `.news-detail__title` sebagai `<h2>`/`<p>` sesuai peran visualnya). |
