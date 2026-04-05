# 🇮🇩 DAERAH INDONESIA - Project Documentation

## 📋 Project Overview

**Daerah Indonesia** adalah platform digital terpercaya untuk menjelajahi keberagaman wilayah Indonesia dengan data akurat dan terkini. Aplikasi ini menyediakan informasi komprehensif tentang 7 pulau utama, 34 provinsi, dan ribuan kabupaten/kota di Indonesia.

### 🎯 Tujuan Project
Memberikan platform edukasi dan referensi tentang keberagaman geografis, budaya, wisata, dan ekonomi Indonesia dengan antarmuka yang modern dan user-friendly.

---

## ✨ Fitur Utama

| Fitur | Deskripsi |
|-------|-----------|
| 🏝️ **7 Pulau Utama** | Informasi lengkap tentang pulau-pulau besar Indonesia |
| 🗺️ **34 Provinsi** | Data resmi dari sumber terpercaya |
| 🏛️ **500+ Kabupaten/Kota** | Informasi wilayah administratif terbaru |
| 🏖️ **Tempat Wisata** | Rekomendasi destinasi wisata di setiap pulau |
| 🎭 **Budaya & Tradisi** | Tarian, musik, festival, dan kuliner khas |
| 💼 **Ekonomi & Industri** | Informasi ekonomi dan produk unggulan |
| 🔍 **Pencarian Cerdas** | Temukan wilayah dengan mudah |
| 📱 **Responsive Design** | Optimal di semua perangkat |
| ⚡ **Performa Tinggi** | Built dengan React & Vite |
| 🎨 **UI Modern** | Dark theme yang elegan dan profesional |

---

## 🛠️ Technology Stack

### Frontend Framework
- **React** 18.3.1 - UI library dengan component-based architecture
- **Vite** 8.0.0 - Build tool yang cepat dan modern
- **React Router DOM** 6.30.3 - Client-side routing

### Styling & UI
- **Tailwind CSS** - Utility-first CSS framework
- **PostCSS** - CSS processing

### Development Tools
- **ESLint** - Code quality & style checker
- **TypeScript** - Optional type checking

### Platform
- **Hosting**: Vercel
- **Repository**: GitHub

---

## 📁 Project Structure

```
daerah-indonesia/
│
├── 📄 Configuration Files
│   ├── package.json           # Dependencies & project metadata
│   ├── vite.config.js         # Vite build configuration
│   ├── tailwind.config.js     # Tailwind CSS configuration
│   ├── postcss.config.js      # PostCSS configuration
│   ├── eslint.config.js       # ESLint configuration
│   └── index.html             # HTML entry point
│
├── 📁 public/
│   └── [Static assets]        # Images, icons, favicon
│
└── 📁 src/
    │
    ├── 📄 main.jsx            # Application entry point
    ├── 📄 App.jsx             # Root component with routing
    ├── 📄 App.css             # App-level styles
    ├── 📄 index.css           # Global styles
    │
    ├── 📁 components/         # Reusable React components
    │   ├── Navbar.jsx         # Navigation bar component
    │   ├── Footer.jsx         # Footer component
    │   ├── LoadingSpinner.jsx # Loading state component
    │   └── ErrorBoundary.jsx  # Error handling component
    │
    ├── 📁 data/               # Static data files
    │   └── islands.js         # Island data with comprehensive information
    │
    └── 📁 pages/              # Page/Route components
        ├── Home.jsx           # Landing page / Home page
        ├── About.jsx          # About page
        ├── Islands.jsx        # Islands listing & browsing page
        ├── Island.jsx         # Individual island detail page
        ├── Provinsi.jsx       # Provinces listing & browsing page
        └── Kabupaten.jsx      # Regencies/Cities page
```

---

## 🗺️ Routes & Pages

### Route Map

| Route | Component | Deskripsi |
|-------|-----------|-----------|
| `/` | Home.jsx | Landing page dengan hero section dan overview |
| `/about` | About.jsx | Halaman tentang aplikasi dan tim |
| `/pulau` | Islands.jsx | Daftar 7 pulau utama Indonesia |
| `/pulau/:id` | Island.jsx | Detail informasi pulau individual |
| `/provinsi` | Provinsi.jsx | Daftar 34 provinsi Indonesia |
| `/provinsi/:idProv/kabupaten` | Kabupaten.jsx | Daftar kabupaten/kota per provinsi |

### Navigation Flow

```
Home
├── → About
├── → Islands (Pulau)
│   └── → Island Detail
└── → Provinces (Provinsi)
    └── → Regencies (Kabupaten)
```

---

## 🧩 Component Architecture

### Core Components

#### **Navbar.jsx** 
- Navigation header dengan link ke halaman utama
- Responsive menu untuk mobile
- Branding & logo

#### **Footer.jsx**
- Footer dengan informasi copyright
- Link social media
- Informasi kontak

#### **LoadingSpinner.jsx**
- Loading state indicator
- Digunakan saat data sedang diambil

#### **ErrorBoundary.jsx**
- Error handling untuk React errors
- Menampilkan fallback UI jika terjadi error

---

## 📊 Data Management

### Data Source
- **API**: RESTful API dari emsifa.github.io
- **Static Data**: `src/data/islands.js`

### Data Structure

Aplikasi mengelola data untuk:
- **Pulau** - 7 pulau utama (Sumatera, Java, Kalimantan, Sulawesi, Maluku, Papua, Nusa Tenggara)
- **Provinsi** - 34 provinsi dengan informasi geografis
- **Kabupaten/Kota** - 500+ wilayah administratif
- **Informasi Tambahan** - Wisata, budaya, kuliner, ekonomi setiap daerah

---

## 🚀 Getting Started

### Prerequisites
- Node.js >= 18.0.0
- npm >= 8.0.0

### Installation Steps

1. **Clone Repository**
   ```bash
   git clone https://github.com/username/daerah-indonesia.git
   cd daerah-indonesia
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Start Development Server**
   ```bash
   npm run dev
   ```

4. **Access Application**
   ```
   http://localhost:5174
   ```

---

## 📜 Available Scripts

| Command | Purpose |
|---------|---------|
| `npm run dev` | Start development server dengan hot reload |
| `npm run build` | Build production-ready bundle |
| `npm run preview` | Preview production build secara lokal |
| `npm run lint` | Jalankan ESLint untuk code quality check |
| `npm run lint:fix` | Otomatis perbaiki ESLint issues |
| `npm run type-check` | Type checking dengan TypeScript |
| `npm test` | Jalankan test suite |

---

## 🎨 Design & Styling

### Design System
- **Color Theme**: Blue & Indigo gradient background
- **Typography**: Responsive font sizes
- **Spacing**: Tailwind's standardized spacing scale
- **Components**: Pre-built Tailwind component patterns

### Tailwind CSS
- Utility-first approach untuk styling
- Responsive design dengan mobile-first methodology
- Custom theme configuration di `tailwind.config.js`

### Global Styles
- `src/index.css` - Global CSS variables dan resets
- `src/App.css` - App-level component styles

---

## 🔄 Development Workflow

### Code Quality Standards
- **ESLint**: Automated code style checking
- **Prettier**: Code formatting (optional)
- **Type Safety**: TypeScript integration available

### Best Practices
1. Component-based architecture
2. Separation of concerns (Components, Pages, Data)
3. DRY (Don't Repeat Yourself) principle
4. Responsive design patterns
5. Error handling dengan ErrorBoundary

---

## 📱 Responsive Design

Aplikasi dioptimalkan untuk:
- 📱 **Mobile** (320px+)
- 📱 **Tablet** (768px+)
- 💻 **Desktop** (1024px+)
- 🖥️ **Wide Screen** (1280px+)

Menggunakan Tailwind CSS breakpoints untuk responsive design.

---

## 🌐 Deployment

### Platform: Vercel
- **URL**: https://daerah-indonesia.vercel.app
- **Deployment**: Automatic dari GitHub push
- **Environment**: Production-ready build

### Build & Deployment Process
```bash
# Build production bundle
npm run build

# Output directory: dist/
# Deploy dist/ folder to Vercel
```

---

## 📚 Key Dependencies

```json
{
  "react": "^18.3.1",
  "react-dom": "^18.3.1",
  "react-router-dom": "^6.30.3",
  "tailwindcss": "^3.4.x",
  "vite": "^8.0.0",
  "eslint": "^9.39.4"
}
```

---

## 📝 License & Credits

- **License**: MIT
- **Author**: Daerah Indonesia Team
- **Repository**: https://github.com/username/daerah-indonesia
- **Issues**: https://github.com/username/daerah-indonesia/issues

---

## 🤝 Contributing Guidelines

### Code Standards
- Follow ESLint configuration
- Use component-based architecture
- Add comments untuk complex logic
- Test di multiple devices

### Commit Message Format
```
[type]: description

Types: feat, fix, docs, style, refactor, perf, test, chore
```

---

## 🐛 Troubleshooting

### Common Issues

| Issue | Solusi |
|-------|--------|
| Port 5174 sudah terpakai | Ganti port di `vite.config.js` atau kill proses yang menggunakan port |
| Dependencies error | Jalankan `npm install` atau `npm ci` |
| ESLint errors | Jalankan `npm run lint:fix` untuk auto-fix |
| Hot reload tidak bekerja | Restart dev server |

---

## 📞 Support & Contact

- **Issues**: GitHub Issues
- **Email**: [contact@daerah-indonesia.com]
- **Documentation**: Check README.md untuk detail lebih lanjut

---

## ✅ Project Checklist

- [x] Project setup dengan Vite
- [x] React Router implementation
- [x] Tailwind CSS configuration
- [x] Component structure
- [x] Routing system
- [x] Responsive design
- [x] ESLint configuration
- [ ] Unit tests
- [ ] Integration tests
- [ ] E2E tests
- [ ] API documentation
- [ ] User documentation

---

## 🎯 Future Roadmap

- [ ] Add search functionality
- [ ] Implement filters & sorting
- [ ] Add user authentication
- [ ] Create admin panel
- [ ] Add more detailed island information
- [ ] Implement multilingual support
- [ ] Add social sharing features
- [ ] Performance optimization
- [ ] SEO improvements
- [ ] Analytics integration

---

**Last Updated**: April 2026  
**Status**: Active Development  
**Version**: 1.0.0
