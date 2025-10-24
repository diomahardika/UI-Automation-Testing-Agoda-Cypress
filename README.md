# Proyek Uji End-to-End (E2E) Agoda dengan Cypress

Proyek ini berisi serangkaian skrip pengujian *end-to-end* otomatis untuk alur pemesanan tiket pesawat di situs web Agoda.com. Pengujian ini dibuat menggunakan [Cypress](https://www.cypress.io/) untuk mensimulasikan interaksi pengguna nyata, mulai dari pencarian penerbangan hingga verifikasi data di halaman pembayaran.

## 🚀 Fitur Utama yang Diuji

-   **Pencarian Penerbangan**: Mengisi form keberangkatan, tujuan, dan tanggal.
-   **Filter & Sortir**: Mengurutkan hasil pencarian berdasarkan "Earliest first" dan memfilter berdasarkan maskapai tertentu ("Malaysia Airlines").
-   **Pemilihan Penerbangan**: Memilih penerbangan pertama dari hasil yang telah difilter.
-   **Pengisian Data**: Mengisi rincian kontak dan data penumpang di halaman detail pemesanan.
-   **Verifikasi Data**: Melakukan *assertion* di halaman pembayaran untuk memastikan konsistensi data berikut:
    -   Nama lengkap penumpang.
    -   Total harga pemesanan.
    -   Waktu keberangkatan dan kedatangan.

## 🛠️ Teknologi yang Digunakan

-   **Framework Pengujian**: [Cypress](https://www.cypress.io/)
-   **Bahasa**: JavaScript
-   **Manajemen Dependensi**: Node.js & npm
-   **Plugin Cypress**:
    -   `cypress-xpath`: Untuk menggunakan selector XPath.
    -   `cypress-mochawesome-reporter`: Untuk menghasilkan laporan pengujian HTML yang interaktif.
-   **Manajemen Konfigurasi**: `dotenv` untuk mengelola variabel lingkungan seperti URL dasar.

## 📂 Struktur Proyek

Proyek ini mengadopsi pola desain **Page Object Model (POM)** untuk keterbacaan dan pemeliharaan kode yang lebih baik.

```
e2e-agoda-testing/
├── cypress/
│   ├── e2e/
│   │   └── 1-ui-testing/
│   │       └── agoda.cy.js       # File spesifikasi tes utama
│   ├── fixtures/
│   │   └── passengerData.json  # Data uji untuk penumpang
│   ├── locators/
│   │   └── agodaLocators.js    # Pusat semua selector XPath
│   ├── pages/
│   │   ├── homePage.js         # Objek halaman untuk Home
│   │   ├── flightsPage.js      # Objek halaman untuk Hasil Pencarian
│   │   ├── detailBookingPage.js# Objek halaman untuk Detail Pemesanan
│   │   └── paymentPages.js     # Objek halaman untuk Pembayaran
│   ├── reports/                # Direktori output untuk laporan HTML
│   └── support/
│       ├── e2e.js              # Konfigurasi global Cypress
│       └── commands.js         # Perintah kustom Cypress
├── .gitignore
├── cypress.config.js           # File konfigurasi utama Cypress
├── package.json                # Dependensi dan skrip proyek
└── README.md
```

## ⚙️ Instalasi dan Konfigurasi

Ikuti langkah-langkah berikut untuk menjalankan proyek ini di mesin lokal Anda.

**1. Prasyarat**
-   Pastikan [Node.js](https://nodejs.org/en/) (versi 16 atau lebih tinggi) dan npm terinstal.

**2. Kloning Repositori**
```bash
git clone <URL-repositori-Anda>
cd e2e-agoda-testing
```

**3. Instal Dependensi**
Jalankan perintah berikut untuk menginstal semua dependensi yang tercantum di `package.json`.
```bash
npm install
```

**4. Konfigurasi Variabel Lingkungan**
Buat file baru bernama `.env` di direktori root proyek.
```
e2e-agoda-testing/
├── .env                <-- Buat file ini
├── cypress/
...
```
Tambahkan baris berikut ke dalam file `.env` Anda.


## ▶️ Menjalankan Tes

Proyek ini menyediakan dua cara untuk menjalankan tes.

**1. Melalui Cypress Test Runner (Mode Interaktif)**
Perintah ini akan membuka antarmuka grafis Cypress, di mana Anda dapat memilih dan menjalankan tes secara visual.
```bash
npm run cypress:open
```

**2. Melalui Command Line (Mode Headless)**
Perintah ini akan menjalankan semua tes di browser Chrome secara *headless* (tanpa membuka jendela browser) dan menghasilkan laporan HTML setelah selesai.
```bash
npm run html-report
```

## 📊 Laporan Pengujian

Setelah menjalankan tes dengan skrip `html-report`, sebuah laporan HTML interaktif akan dibuat secara otomatis di direktori `cypress/reports/html/`.

Buka file `index.html` di dalam direktori tersebut untuk melihat rincian hasil tes, termasuk langkah-langkah, durasi, *screenshot* (jika gagal), dan rekaman video.
