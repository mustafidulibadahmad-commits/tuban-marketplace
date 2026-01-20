# 🛒 Tuban Marketplace

Platform e-commerce untuk produk lokal Kabupaten Tuban, Jawa Timur. Aplikasi ini memungkinkan UMKM dan penjual lokal untuk menjual produk mereka secara online, dan pembeli untuk membeli produk lokal dengan mudah.

![Next.js](https://img.shields.io/badge/Next.js-14-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.0-38bdf8?style=for-the-badge&logo=tailwind-css)
![SQLite](https://img.shields.io/badge/SQLite-3.0-003B57?style=for-the-badge&logo=sqlite)

## 📋 Daftar Isi

- [Fitur Utama](#-fitur-utama)
- [Teknologi](#-teknologi)
- [Prasyarat](#-prasyarat)
- [Instalasi](#-instalasi)
- [Cara Menggunakan](#-cara-menggunakan)
- [Struktur Project](#-struktur-project)
- [Screenshots](#-screenshots)
- [API Endpoints](#-api-endpoints)
- [Pengembangan Selanjutnya](#-pengembangan-selanjutnya)
- [Kontribusi](#-kontribusi)
- [Lisensi](#-lisensi)

## ✨ Fitur Utama

### 🛍️ Untuk Pembeli (Buyer)
- ✅ **Pencarian & Filter Produk** - Cari produk berdasarkan nama, kategori, dan filter
- ✅ **Keranjang Belanja** - Tambah produk ke keranjang dengan mudah
- ✅ **Quick Add to Cart** - Tambah ke keranjang langsung dari product card
- ✅ **Checkout & Pesanan** - Proses checkout yang mudah dan aman
- ✅ **Tracking Pesanan** - Lihat status pesanan Anda
- ✅ **Produk Terkait** - Rekomendasi produk berdasarkan kategori
- ✅ **Product Badges** - Badge "Baru" untuk produk terbaru

### 🏪 Untuk Penjual (Seller)
- ✅ **Dashboard Seller** - Kelola produk dengan mudah
- ✅ **Tambah/Edit/Hapus Produk** - Manajemen produk lengkap
- ✅ **Kelola Stok & Harga** - Update stok dan harga real-time
- ✅ **Lihat Pesanan** - Monitor pesanan yang masuk

### 🎨 Fitur Umum
- ✅ **Sistem Autentikasi** - Register, Login, Logout dengan JWT
- ✅ **Manajemen Produk** - Kategori, gambar, deskripsi lengkap
- ✅ **Sistem Keranjang** - Update quantity langsung di cart
- ✅ **Manajemen Pesanan** - Status tracking (pending, processing, shipped, delivered)
- ✅ **UI Modern & Responsif** - Design yang cantik dengan Tailwind CSS
- ✅ **Error Handling** - Fallback gambar jika gagal dimuat

## 🛠️ Teknologi

- **Framework**: [Next.js 14](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/)
- **Database**: [SQLite](https://www.sqlite.org/) dengan [better-sqlite3](https://github.com/WiseLibs/better-sqlite3)
- **Authentication**: [JWT](https://jwt.io/) (JSON Web Tokens)
- **Password Hashing**: [bcryptjs](https://github.com/dcodeIO/bcrypt.js)

## 📋 Prasyarat

- **Node.js** 18.17.0 atau lebih tinggi
- **npm** atau **yarn**
- **Git** (untuk clone repository)

## 🚀 Instalasi

### 1. Clone Repository

```bash
git clone https://github.com/username/tuban-marketplace.git
cd tuban-marketplace
```

### 2. Install Dependencies

```bash
npm install
```

Jika ada masalah dengan peer dependencies, gunakan:

```bash
npm install --legacy-peer-deps
```

### 3. Setup Environment Variables (Opsional)

Buat file `.env.local` di root project:

```env
JWT_SECRET=your-secret-key-here
NEXT_PUBLIC_BASE_URL=http://localhost:3000
```

### 4. Jalankan Development Server

```bash
npm run dev
```

### 5. Akses Aplikasi

Buka browser dan akses: [http://localhost:3000](http://localhost:3000)

Database akan dibuat otomatis saat pertama kali aplikasi dijalankan di folder `data/marketplace.db`.

### 6. (Opsional) Isi Data Sampel

Untuk demo, Anda bisa mengisi database dengan produk sampel:

```bash
# Via API
curl -X POST http://localhost:3000/api/seed

# Atau akses via browser
http://localhost:3000/admin/seed
```

**Akun Seller untuk Demo:**
- Email: `seller@tubanmarketplace.com`
- Password: `seller123`

## 📖 Cara Menggunakan

### Sebagai Pembeli

1. **Daftar/Login** - Buat akun baru atau login dengan akun yang sudah ada
2. **Jelajahi Produk** - Lihat produk di homepage atau halaman produk
3. **Cari Produk** - Gunakan search bar atau filter berdasarkan kategori
4. **Tambah ke Keranjang** - Klik "Tambah ke Keranjang" di product card atau halaman detail
5. **Checkout** - Klik "Checkout" di halaman cart dan isi informasi pengiriman
6. **Lihat Pesanan** - Track pesanan Anda di halaman "Pesanan Saya"

### Sebagai Penjual

1. **Daftar sebagai Seller** - Pilih role "Penjual" saat registrasi
2. **Akses Dashboard** - Klik "Dashboard" di navbar setelah login
3. **Tambah Produk** - Klik "Tambah Produk" dan isi informasi produk
4. **Kelola Produk** - Edit atau hapus produk sesuai kebutuhan
5. **Monitor Pesanan** - Lihat pesanan yang masuk dari pembeli

## 📁 Struktur Project

```
tuban-marketplace/
├── app/
│   ├── api/              # API routes
│   │   ├── auth/         # Authentication endpoints
│   │   ├── products/      # Product endpoints
│   │   ├── cart/         # Cart endpoints
│   │   ├── orders/       # Order endpoints
│   │   └── seed/         # Seed data endpoints
│   ├── products/         # Product pages
│   ├── cart/             # Cart page
│   ├── checkout/         # Checkout page
│   ├── orders/           # Orders page
│   ├── dashboard/        # Seller dashboard
│   ├── login/            # Login page
│   ├── register/         # Register page
│   └── page.tsx          # Homepage
├── components/           # React components
│   ├── Navbar.tsx
│   ├── ProductCard.tsx
│   └── Footer.tsx
├── lib/                  # Utilities
│   ├── db.ts            # Database setup
│   ├── auth.ts          # Authentication utilities
│   └── types.ts         # TypeScript types
├── data/                # Database files (auto-generated)
└── public/              # Static files
```

## 🗄️ Struktur Database

### Users
- Informasi pengguna, password ter-hash, role (buyer/seller/admin)

### Products
- Barang yang dijual, harga, stok, kategori, gambar

### Cart
- Item dalam keranjang belanja pengguna

### Orders
- Pesanan dengan status (pending, processing, shipped, delivered, cancelled)

### Order Items
- Detail item dalam setiap pesanan

### Reviews
- Rating dan review produk (untuk pengembangan selanjutnya)

## 📸 Screenshots

### Homepage
- Hero section dengan gradient yang menarik
- Feature cards yang informatif
- Product grid dengan product cards yang modern

### Product Page
- Grid produk dengan search dan filter
- Product cards dengan quick add to cart
- Badge "Baru" untuk produk terbaru

### Cart Page
- Update quantity langsung di cart
- Ringkasan belanja yang jelas
- Checkout button yang mudah diakses

### Dashboard Seller
- Interface yang user-friendly
- Form tambah/edit produk yang lengkap
- Grid produk dengan action buttons

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/register` - Registrasi user baru
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user
- `GET /api/auth/me` - Get user info

### Products
- `GET /api/products` - Get semua produk (dengan query params: category, search, status)
- `POST /api/products` - Tambah produk baru (seller only)
- `GET /api/products/[id]` - Get detail produk
- `PUT /api/products/[id]` - Update produk (seller only)
- `DELETE /api/products/[id]` - Hapus produk (seller only)

### Cart
- `GET /api/cart` - Get cart items
- `POST /api/cart` - Tambah item ke cart
- `DELETE /api/cart?id=[cartId]` - Hapus item dari cart

### Orders
- `GET /api/orders` - Get semua pesanan user
- `POST /api/orders` - Buat pesanan baru

### Seed
- `POST /api/seed` - Isi database dengan data sampel

## 🚧 Pengembangan Selanjutnya

- [ ] Integrasi payment gateway (Midtrans/Stripe)
- [ ] Upload gambar produk (dengan storage service)
- [ ] Sistem review dan rating produk
- [ ] Notifikasi email untuk pesanan
- [ ] Chat antar pengguna
- [ ] Pencarian advanced dengan filter lebih banyak
- [ ] Dashboard analytics untuk seller
- [ ] Mobile app (React Native)
- [ ] Integrasi dengan Google Maps untuk lokasi
- [ ] Sistem voucher dan diskon
- [ ] Wishlist/Favorites
- [ ] Product comparison
- [ ] Share product ke media sosial

## 🔒 Keamanan

- ✅ Password di-hash menggunakan bcryptjs
- ✅ JWT untuk authentication
- ✅ Validasi input di semua endpoint
- ✅ SQL injection protection dengan parameterized queries
- ✅ Role-based access control
- ✅ HTTP-only cookies untuk JWT

## 🐛 Troubleshooting

### Error: Unsupported engine / Node version too old

**Solusi**: Upgrade Node.js ke versi 18.17.0 atau lebih tinggi.

### Database tidak terbuat

- Pastikan folder project memiliki permission write
- Cek console untuk error message
- Coba akses `/api/init-db` secara manual

### Error saat install dependencies

- Pastikan Node.js versi 18.17.0 atau lebih tinggi terinstall
- Coba hapus `node_modules` dan `package-lock.json`, lalu install ulang:
  ```bash
  rm -rf node_modules package-lock.json
  npm install --legacy-peer-deps
  ```

### Port 3000 sudah digunakan

- Gunakan port lain dengan menambahkan flag:
  ```bash
  npm run dev -- -p 3001
  ```

### Gambar produk tidak muncul

- Pastikan URL gambar valid
- Cek console browser untuk error CORS
- Gunakan endpoint `/api/seed/update-images` untuk update gambar

## 🤝 Kontribusi

Kontribusi sangat diterima! Silakan:

1. Fork repository ini
2. Buat branch untuk fitur baru (`git checkout -b feature/AmazingFeature`)
3. Commit perubahan Anda (`git commit -m 'Add some AmazingFeature'`)
4. Push ke branch (`git push origin feature/AmazingFeature`)
5. Buka Pull Request

## 📝 Lisensi

MIT License - lihat file [LICENSE](LICENSE) untuk detail lebih lanjut.

## 👨‍💻 Dibuat untuk

**Kabupaten Tuban, Jawa Timur** - Platform untuk mendukung UMKM dan ekonomi lokal.

---

**Selamat berbelanja di Tuban Marketplace! 🛒✨**

Jika Anda menyukai project ini, jangan lupa berikan ⭐ di GitHub!
