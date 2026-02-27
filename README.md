# SEO RankRadar 🚀

**Lihat Posisi Anda. Kalahkan Kompetitor. Sekarang.**

SEO RankRadar adalah aplikasi web (Single-Page Application) yang memungkinkan pemilik website, praktisi SEO, dan pemasar digital untuk melacak peringkat keyword, mendapatkan analisis SEO berbasis AI, dan mengekspor laporan profesional dalam hitungan detik.

---

## 🌟 Fitur Utama (MVP)

1.  **Pelacak Peringkat Instan**: Masukkan domain & keyword, dapatkan posisi ranking Google (Top 100).
2.  **Analisis AI Cerdas**: Mendapatkan insight SEO otomatis (Score, KW Cannibalization, Priority Fixes).
3.  **Laporan Visual**: Dashboard interaktif dengan grafik distribusi peringkat.
4.  **Ekspor PDF**: Unduh laporan lengkap siap presentasi.
5.  **Tanpa Registrasi**: Langsung pakai tanpa login.

---

## 🛠 Tech Stack

### Frontend (Client)
- **Framework**: React.js (Vite)
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Charts**: Chart.js / React-Chartjs-2
- **Network**: Axios

### Backend (Server)
- **Runtime**: Node.js
- **Framework**: Express.js
- **Queue System**: In-memory Queue Service (custom implementation for MVP)
- **PDF Generation**: Puppeteer
- **Security**: Helmet, Rate Limiting, CORS

---

## 🚀 Cara Setup & Menjalankan Aplikasi

### Prasyarat
- Node.js v18+ (Disarankan v20 LTS)
- NPM atau Yarn

### 1. Clone Repository
```bash
git clone https://github.com/your-username/seo-rankradar.git
cd seo-rankradar
```

### 2. Setup Backend (Server)
```bash
cd server
npm install
# Buat file .env (opsional, default PORT=3000)
# cp .env.example .env
# Jalankan server
node server.js
```
*Server akan berjalan di http://localhost:3000*

### 3. Setup Frontend (Client)
Buka terminal baru:
```bash
cd client
npm install
# Jalankan mode development
# npm run dev
```
*Frontend akan berjalan di http://localhost:5173 (atau port lain yang tersedia)*

---

## 🧪 Cara Menggunakan

1.  Buka aplikasi di browser (biasanya `http://localhost:5173`).
2.  Masukkan **Domain Website** (contoh: `tokopedia.com`).
3.  Masukkan **Target Keywords** (satu per baris).
    *   *Tips: Klik tombol "Try Example" untuk mengisi data dummy.*
4.  Klik **"Analyze Now"**.
5.  Tunggu proses analisis (progress bar akan berjalan).
6.  Lihat laporan lengkap dan klik **"Download PDF"** untuk menyimpan hasil.

---

## ⚠️ Catatan Penting (MVP Limitations)

- **Mock Data**: Saat ini, aplikasi menggunakan *Mock Services* untuk SERP & AI Analysis agar dapat dijalankan tanpa API Key berbayar.
- **In-Memory Storage**: Data job disimpan di memori server. Restart server akan menghapus history job yang sedang berjalan.
- **PDF Generation**: PDF digenerate menggunakan Puppeteer di backend.

---

## 📝 Lisensi

ISC License.
