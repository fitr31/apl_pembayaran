# Aplikasi Pembayaran Boarding School

Aplikasi mobile web untuk mengelola pembayaran boarding school dengan desain yang modern dan user-friendly.

## Fitur Utama

### 🏠 Halaman Onboarding
- Desain yang menarik dengan ilustrasi gedung sekolah
- Tombol "Get Started" untuk memulai aplikasi

### 🔐 Halaman Login
- Form login dengan field Nama, Kelas, Nomor HP, dan PIN
- Opsi login menggunakan Gmail
- Opsi login menggunakan Facebook
- Navigasi ke halaman beranda setelah login

### 🏠 Halaman Beranda
- Menu utama aplikasi
- Tombol untuk memilih metode pembayaran
- Tombol untuk melihat detail tagihan
- Bottom navigation dengan 3 tab: Beranda, Riwayat, dan Profil

### 📱 Halaman Riwayat
- Menampilkan riwayat pembayaran
- Status pembayaran (berhasil, pending, gagal)
- Navigasi antar tab yang responsif

### 👤 Halaman Profil
- Informasi profil siswa
- Data pribadi dan akademik

### 💳 Halaman Metode Pembayaran
- Transfer Bank (BCA, BNI, Mandiri)
- Virtual Account (BCA, BNI, Mandiri)
- Pembayaran Tunai ke Petugas

### 📋 Halaman Detail Tagihan
- Rincian biaya (SPP, Uang Makan, Perlengkapan)
- Total tagihan yang harus dibayar
- Tombol "Bayar Sekarang" untuk melanjutkan ke pembayaran

## Teknologi yang Digunakan

- **HTML5** - Struktur halaman
- **CSS3** - Styling dan animasi
- **JavaScript (ES6+)** - Interaktivitas dan navigasi
- **Font Awesome** - Icon library
- **Responsive Design** - Mendukung berbagai ukuran layar

## Cara Menjalankan

1. **Clone atau download** repository ini
2. **Buka file** `index.html` di browser web
3. **Aplikasi siap digunakan** tanpa perlu instalasi tambahan

## Struktur File

```
pembayaran/
├── index.html          # File utama HTML
├── styles.css          # Styling CSS
├── script.js           # JavaScript functionality
├── package.json        # Dependencies (untuk React Native - tidak digunakan)
├── App.js             # React Native app (tidak digunakan)
├── index.js           # React Native entry (tidak digunakan)
└── README.md          # Dokumentasi ini
```

## Fitur Navigasi

### Flow Aplikasi
1. **Onboarding** → **Login** (klik "Get Started")
2. **Login** → **Beranda** (klik "Login")
3. **Login** → **Gmail Login** (klik "Login pakai Gmail")
4. **Login** → **Facebook Login** (klik "Login pakai Facebook")
5. **Beranda** → **Metode Pembayaran** (klik "Pilih Metode Pembayaran")
6. **Beranda** → **Detail Tagihan** (klik "Lihat Detail Tagihan")
7. **Detail Tagihan** → **Metode Pembayaran** (klik "Bayar Sekarang")

### Bottom Navigation
- **Beranda** - Halaman utama
- **Riwayat** - Riwayat pembayaran
- **Profil** - Informasi profil

## Responsivitas

Aplikasi dirancang untuk berfungsi optimal di:
- 📱 **Mobile** (320px - 480px)
- 📱 **Tablet** (481px - 768px)
- 💻 **Desktop** (769px+)

## Browser Support

- ✅ Chrome (versi terbaru)
- ✅ Firefox (versi terbaru)
- ✅ Safari (versi terbaru)
- ✅ Edge (versi terbaru)

## Fitur Tambahan

- **Touch Gestures** - Support swipe untuk navigasi
- **Keyboard Navigation** - ESC key untuk kembali
- **Smooth Animations** - Transisi antar halaman yang halus
- **Form Validation** - Validasi input yang user-friendly
- **Loading States** - Feedback visual untuk aksi user

## Customization

### Mengubah Warna
Edit file `styles.css` dan ubah variabel warna:
```css
:root {
    --primary-color: #007AFF;
    --secondary-color: #4CAF50;
    --background-color: #FFFFFF;
    --text-color: #333333;
}
```

### Menambah Halaman Baru
1. Tambahkan HTML untuk halaman baru
2. Tambahkan CSS styling
3. Tambahkan JavaScript untuk navigasi
4. Update fungsi `showScreen()` jika diperlukan

## Troubleshooting

### Aplikasi tidak berfungsi
- Pastikan semua file berada dalam folder yang sama
- Buka di browser modern
- Periksa console browser untuk error

### Styling tidak muncul
- Pastikan file `styles.css` ada dan dapat diakses
- Periksa path file di HTML

### JavaScript tidak berfungsi
- Pastikan file `script.js` ada dan dapat diakses
- Periksa console browser untuk error JavaScript

## Kontribusi

Untuk berkontribusi pada pengembangan aplikasi:
1. Fork repository
2. Buat branch fitur baru
3. Commit perubahan
4. Push ke branch
5. Buat Pull Request

## Lisensi

Aplikasi ini dibuat untuk tujuan edukasi dan dapat digunakan secara bebas.

## Kontak

Untuk pertanyaan atau saran, silakan buat issue di repository ini.

---

**Note**: Aplikasi ini adalah prototype HTML/CSS/JavaScript. Untuk production, disarankan menggunakan framework modern seperti React, Vue, atau Angular dengan backend yang sesuai.

