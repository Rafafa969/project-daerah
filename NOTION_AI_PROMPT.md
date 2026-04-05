# 📝 Prompt untuk Notion AI - Daerah Indonesia Project

Gunakan prompt berikut di Notion AI untuk membuat dokumentasi project yang komprehensif:

---

## ✨ Prompt Lengkap

```
Buatkan dokumentasi project React yang komprehensif untuk project bernama "Daerah Indonesia" dengan detail berikut:

## Informasi Project
- Nama: Daerah Indonesia
- Versi: 1.0.0
- Deskripsi: Platform digital terpercaya untuk menjelajahi keberagaman wilayah Indonesia dengan informasi lengkap tentang 7 pulau utama, 34 provinsi, dan ribuan kabupaten/kota. Temukan tempat wisata, budaya, kuliner, dan ekonomi setiap daerah.
- License: MIT
- Author: Daerah Indonesia Team
- GitHub: https://github.com/username/daerah-indonesia
- Live Demo: https://daerah-indonesia.vercel.app

## Fitur Utama
- 7 Pulau Utama - Informasi lengkap tentang pulau-pulau besar Indonesia
- 34 Provinsi Lengkap - Data resmi dari sumber terpercaya
- 500+ Kabupaten/Kota - Informasi wilayah administratif terbaru
- Tempat Wisata - Rekomendasi destinasi wisata di setiap pulau
- Budaya & Tradisi - Tarian, musik, festival, dan kuliner khas
- Ekonomi & Industri - Informasi ekonomi dan produk unggulan
- Pencarian Cerdas - Temukan wilayah dengan mudah
- Responsive Design - Optimal di semua perangkat
- Performa Tinggi - Built dengan React & Vite
- UI Modern - Dark theme yang elegan dan profesional

## Tech Stack
- Frontend: React 18.3.1
- Build Tool: Vite 8.0.0
- Routing: React Router DOM 6.30.3
- Styling: Tailwind CSS
- Linting: ESLint
- Hosting: Vercel
- Data Source: RESTful API dari emsifa.github.io

## Struktur Project
- src/components/ - Navbar.jsx, Footer.jsx, LoadingSpinner.jsx, ErrorBoundary.jsx
- src/pages/ - Home.jsx, About.jsx, Islands.jsx, Island.jsx, Provinsi.jsx, Kabupaten.jsx
- src/data/ - islands.js
- src/App.jsx - Main app dengan routing
- src/main.jsx - Entry point
- Configuration files: package.json, vite.config.js, tailwind.config.js, eslint.config.js

## Routes
- / (Home)
- /about (About)
- /pulau (Islands List)
- /pulau/:id (Island Detail)
- /provinsi (Provinces List)
- /provinsi/:idProv/kabupaten (Regencies)

## Scripts Tersedia
- npm run dev - Development server
- npm run build - Production build
- npm run preview - Preview production build
- npm run lint - Code quality check
- npm run lint:fix - Auto fix linting issues
- npm run type-check - TypeScript type checking
- npm run test - Run tests

Buatkan dokumentasi dengan format berikut:

1. **Overview & Tujuan**
   - Deskripsi singkat project
   - Tujuan utama
   - Target audience

2. **Fitur Utama**
   - List semua fitur dengan emoji dan penjelasan
   - Highlight keunikan project

3. **Technology Stack**
   - Frontend framework dan versi
   - Styling solution
   - Routing library
   - Development tools
   - Hosting platform

4. **Project Structure**
   - Folder hierarchy yang jelas
   - Penjelasan setiap folder dan file penting
   - Component organization

5. **Navigation & Routes**
   - Route map table
   - Navigation flow diagram
   - Penjelasan setiap halaman

6. **Component Architecture**
   - Diagram komponen utama
   - Penjelasan tiap komponen
   - Component responsibilities

7. **Data Flow**
   - Data source
   - Data management strategy
   - API integration

8. **Getting Started**
   - Prerequisites
   - Installation steps
   - Running locally
   - Environment setup

9. **Development**
   - Available scripts explanation
   - Development workflow
   - Code quality standards
   - Best practices

10. **Deployment**
    - Deployment platform (Vercel)
    - Build process
    - Environment variables
    - Live URL

11. **Design System**
    - Color palette
    - Typography
    - Responsive breakpoints
    - UI components

12. **Testing & Quality**
    - ESLint configuration
    - Code standards
    - Testing approach

13. **Future Enhancements**
    - Planned features
    - Improvement ideas
    - Scaling considerations

14. **Contributing Guidelines**
    - Code standards
    - Commit message format
    - PR process

15. **Troubleshooting**
    - Common issues dan solusi
    - FAQ
    - Support resources

Gunakan:
- Emojis untuk visual interest
- Tables untuk informasi terstruktur
- Code blocks untuk technical details
- Headers yang jelas dan hierarchical
- Bullet points untuk list items
- Bold text untuk highlight penting
- Internal links untuk navigation

Format output dalam Markdown yang rapi dan siap untuk Notion.
```

---

## 🎯 Prompt Ringkas (Jika Ingin Lebih Cepat)

```
Buatkan dokumentasi lengkap untuk project React "Daerah Indonesia" yang merupakan platform penjelajahan wilayah Indonesia dengan fitur: 7 pulau utama, 34 provinsi, 500+ kabupaten/kota, wisata, budaya, kuliner, dan ekonomi.

Tech Stack: React 18 + Vite + Tailwind CSS + React Router DOM

Routes:
- / (Home)
- /about (About)
- /pulau (Islands)
- /pulau/:id (Island Detail)
- /provinsi (Provinces)
- /provinsi/:idProv/kabupaten (Regencies)

Components: Navbar, Footer, LoadingSpinner, ErrorBoundary

Buatkan dokumentasi dengan:
1. Project overview
2. Fitur-fitur lengkap
3. Tech stack explanation
4. Project structure diagram
5. Component architecture
6. Routes map
7. Getting started guide
8. Development scripts
9. Deployment info
10. Design system
11. Contributing guidelines
12. Troubleshooting section

Format: Professional, terstruktur, dengan emojis dan tables untuk clarity.
```

---

## 🚀 Prompt untuk Fitur Spesifik

### Prompt untuk Create Getting Started Guide
```
Buatkan "Getting Started Guide" untuk project React Daerah Indonesia dengan:
- Prerequisites (Node.js, npm versions)
- Step-by-step installation
- Running development server
- First-time setup tips
- Folder structure overview
- How to navigate the code
- Making first changes
- Common beginner mistakes to avoid
- Links to key files

Format: Tutorial-style, beginner-friendly, dengan code examples.
```

### Prompt untuk Create API Documentation
```
Buatkan dokumentasi API integration untuk Daerah Indonesia project yang menggunakan:
- API Source: emsifa.github.io RESTful API
- Endpoints yang digunakan
- Data structure untuk: Islands, Provinces, Regencies
- How to fetch dan display data
- Error handling
- Caching strategy
- Performance optimization tips

Format: Technical reference, dengan curl examples dan JSON responses.
```

### Prompt untuk Create Component Breakdown
```
Buatkan dokumentasi detail untuk setiap component di Daerah Indonesia:
1. Navbar.jsx - Navigation, responsive menu, branding
2. Footer.jsx - Footer, links, copyright
3. LoadingSpinner.jsx - Loading state, animations
4. ErrorBoundary.jsx - Error handling, fallback UI
5. Home.jsx - Landing page, hero section
6. About.jsx - About page, project info
7. Islands.jsx - Islands listing, grid layout
8. Island.jsx - Island detail, information display
9. Provinsi.jsx - Provinces listing
10. Kabupaten.jsx - Regencies listing

Untuk setiap component:
- Purpose & functionality
- Props & state management
- Key features
- How to reuse
- Common variations

Format: Developer guide, technical details.
```

---

## 💡 Tips Menggunakan Prompt di Notion AI

1. **Copy-paste prompt** langsung ke Notion AI chat
2. **Customize sesuai kebutuhan** - Sesuaikan detail project jika ada perbedaan
3. **Request iterative improvements** - Minta AI untuk refine, reformat, atau tambah detail
4. **Split large prompts** - Jika terlalu panjang, bagi menjadi beberapa prompts
5. **Save hasil sebagai pages** - Copy output ke Notion pages terpisah
6. **Link antar pages** - Gunakan internal links untuk navigate antar dokumentasi

---

## 🔄 Workflow Recommended

### Langkah 1: Overview
Gunakan prompt lengkap untuk create main documentation page

### Langkah 2: Deep Dive
Gunakan prompt spesifik untuk:
- Getting Started Guide
- Component Architecture
- API Documentation

### Langkah 3: Organization
Buat Notion database untuk:
- [ ] Features tracking
- [ ] Component inventory
- [ ] Routes mapping
- [ ] Bug tracking
- [ ] TODO list

### Langkah 4: Enhancement
Tambahkan custom sections:
- Screenshots
- Demo videos
- Team info
- Changelog
- Release notes

---

## ✅ Checklist untuk Dokumentasi Notion

- [ ] Project overview tersedia
- [ ] Tech stack dijelaskan
- [ ] Installation guide lengkap
- [ ] All routes documented
- [ ] Component documentation
- [ ] API integration guide
- [ ] Deployment instructions
- [ ] Troubleshooting section
- [ ] Contributing guidelines
- [ ] Future roadmap
- [ ] Live demo link
- [ ] GitHub repository link
- [ ] Search/index page
- [ ] Quick start guide
- [ ] FAQ section

---

**Tips:** Paste prompt ini satu per satu ke Notion AI untuk hasil terbaik, atau copy seluruhnya dan minta AI untuk process sekaligus.
