# 🇮🇩 Daerah Indonesia

[![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)](https://github.com/username/daerah-indonesia)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![React](https://img.shields.io/badge/React-18.3.1-blue.svg)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-8.0.0-646CFF.svg)](https://vitejs.dev/)

Platform digital terpercaya untuk menjelajahi keberagaman wilayah Indonesia dengan data akurat dan terkini.

## ✨ Fitur Utama

- 🏝️ **7 Pulau Utama** - Informasi lengkap tentang pulau-pulau besar Indonesia
- 🗺️ **34 Provinsi Lengkap** - Data resmi dari sumber terpercaya
- 🏛️ **500+ Kabupaten/Kota** - Informasi wilayah administratif terbaru
- 🏖️ **Tempat Wisata** - Rekomendasi destinasi wisata di setiap pulau
- 🎭 **Budaya & Tradisi** - Tarian, musik, festival, dan kuliner khas
- 💼 **Ekonomi & Industri** - Informasi ekonomi dan produk unggulan
- 🔍 **Pencarian Cerdas** - Temukan wilayah dengan mudah
- 📱 **Responsive Design** - Optimal di semua perangkat
- ⚡ **Performa Tinggi** - Built dengan React & Vite
- 🎨 **UI Modern** - Dark theme yang elegan dan profesional

## 🚀 Demo

Kunjungi [daerah-indonesia.vercel.app](https://daerah-indonesia.vercel.app) untuk melihat demo langsung.

## 🛠️ Teknologi

- **Frontend**: React 18 + Vite
- **Styling**: Tailwind CSS
- **Routing**: React Router DOM
- **API**: RESTful API dari emsifa.github.io
- **Icons**: Emoji & SVG Icons

## 📦 Instalasi

### Persyaratan Sistem
- Node.js >= 18.0.0
- npm >= 8.0.0

### Langkah Instalasi

1. **Clone repository**
   ```bash
   git clone https://github.com/username/daerah-indonesia.git
   cd daerah-indonesia
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Jalankan development server**
   ```bash
   npm run dev
   ```

4. **Buka browser**
   ```
   http://localhost:5174
   ```

## 📜 Scripts Yang Tersedia

```bash
# Development
npm run dev          # Jalankan development server
npm run build        # Build untuk production
npm run preview      # Preview production build
npm run lint         # Jalankan ESLint
npm run lint:fix     # Perbaiki masalah ESLint otomatis
```

## 🏗️ Struktur Proyek

```
daerah-indonesia/
├── public/                 # Static assets
├── src/
│   ├── components/         # Reusable components
│   │   ├── ErrorBoundary.jsx
│   │   ├── Footer.jsx
│   │   ├── LoadingSpinner.jsx
│   │   └── Navbar.jsx
│   ├── data/              # Data files
│   │   └── islands.js     # Island data with comprehensive information
│   ├── pages/             # Page components
│   │   ├── About.jsx
│   │   ├── Home.jsx
│   │   ├── Island.jsx     # Individual island detail page
│   │   ├── Islands.jsx    # Islands listing page
│   │   ├── Kabupaten.jsx
│   │   └── Provinsi.jsx
│   ├── App.jsx            # Main app component
│   ├── main.jsx           # Entry point
│   └── index.css          # Global styles
├── index.html             # HTML template
├── package.json           # Dependencies & scripts
├── vite.config.js         # Vite configuration
└── README.md              # Documentation
```

## 🌐 API

Platform ini menggunakan data dari:
- **Provinsi & Kabupaten**: [emsifa.github.io/api-wilayah-indonesia](https://emsifa.github.io/api-wilayah-indonesia)
- **Proxy Configuration**: Vite proxy untuk menghindari CORS issues

## 🎨 Tema & Desain

- **Color Scheme**: Dark theme dengan gradient yang elegan
- **Typography**: Font system yang konsisten
- **Components**: Modular dan reusable
- **Responsive**: Mobile-first approach

## 🤝 Kontribusi

Kontribusi sangat diterima! Silakan ikuti langkah berikut:

1. Fork repository
2. Buat branch fitur (`git checkout -b feature/AmazingFeature`)
3. Commit perubahan (`git commit -m 'Add some AmazingFeature'`)
4. Push ke branch (`git push origin feature/AmazingFeature`)
5. Buat Pull Request

## 📄 Lisensi

Distributed under the MIT License. See `LICENSE` for more information.

## 📞 Kontak

- **Website**: [daerah-indonesia.vercel.app](https://daerah-indonesia.vercel.app)
- **Issues**: [GitHub Issues](https://github.com/username/daerah-indonesia/issues)

## 🙏 Acknowledgments

- Data wilayah dari [emsifa.github.io](https://emsifa.github.io/api-wilayah-indonesia)
- Icons dari Emoji & Heroicons
- Built with ❤️ untuk Indonesia

---

**Dipersembahkan untuk kemajuan digital Indonesia** 🇮🇩
