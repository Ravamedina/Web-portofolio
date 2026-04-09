# Portfolio Rava - Web Portfolio Website

Website portfolio profesional untuk Rava, seorang Full Stack Developer.

## 📁 File Structure

```
📦 Portfolio Rava
├── index.html          # File HTML utama dengan struktur halaman
├── style.css          # Styling dan desain visual
├── script.js          # JavaScript untuk interaktivitas
├── README.md          # Dokumentasi proyek
└── [images]           # Folder untuk gambar (opsional)
```

## ✨ Features

- **Responsive Design**: Desain yang responsif untuk semua ukuran perangkat
- **Dark Theme**: Tema gelap modern dengan aksen cyan biru
- **Smooth Animations**: Animasi halus untuk pengalaman pengguna yang lebih baik
- **Interactive Navigation**: Navigasi yang interaktif dengan smooth scroll
- **Sections**:
  - 🏠 **Hero Section**: Pengenalan diri dan call-to-action buttons
  - 📋 **About Section**: Informasi tentang diri dan skills
  - 💼 **Projects Section**: Galeri proyek dengan card yang interaktif
  - 📞 **Contact Section**: Informasi kontak dan media sosial
  - 🔗 **Navigation Bar**: Menu navigasi yang sticky

## 🎨 Color Scheme

- **Primary Color**: `#00bfff` (Cyan/Sky Blue)
- **Background**: `#000` (Black)
- **Secondary Background**: `#0a0a0a`, `#111`
- **Text**: `#fff` (White)
- **Muted Text**: `#aaa` (Gray)

## 📱 Responsive Breakpoints

- **Desktop**: 1024px ke atas
- **Tablet**: 768px - 1023px
- **Mobile**: Dibawah 768px

## 🚀 Cara Menggunakan

1. **Buka file `index.html` di browser** atau gunakan Live Server di VS Code
2. **Klik menu navigasi** untuk berpindah antar section
3. **Hover pada elemen** untuk melihat efek interaktif
4. **Sesuaikan konten** sesuai kebutuhan Anda

## ✏️ Cara Mengubah Konten

### Ubah Informasi Pribadi
Edit bagian Hero Section di `index.html`:
```html
<h3>Hello, I'm <span class="highlight">Rava</span></h3>
<h2>Full Stack Developer</h2>
```

### Tambah Proyek
Duplikat `<div class="card">` di Projects Section dan ubah kontentnya:
```html
<div class="card">
    <img src="project-image.jpg" alt="Project Name">
    <div class="card-content">
        <h3>Project Name</h3>
        <p>Deskripsi proyek...</p>
        <div class="card-tags">
            <span class="tag">Technology</span>
        </div>
    </div>
</div>
```

### Ubah Kontak
Edit Contact Section dengan informasi kontak Anda

### Ubah Warna
Edit CSS variables di `style.css`:
```css
:root {
    --primary-color: #00bfff;
    --secondary-color: #111;
    --text-color: #fff;
    --border-color: #333;
    --hover-color: #0099cc;
}
```

## 🎯 Tips Pengembangan

1. **Tambah Gambar**: Ganti URL placeholder dengan gambar lokal atau dari CDN
2. **Optimize Performance**: Kompres gambar sebelum upload
3. **SEO Friendly**: Update meta tags di `<head>`
4. **Mobile First**: Test di berbagai ukuran perangkat
5. **Accessibility**: Tambah alt text pada semua gambar

## 🔧 Browser Compatibility

- Chrome (Latest)
- Firefox (Latest)
- Safari (Latest)
- Edge (Latest)

## 📝 Credits

Desain modern dengan fokus pada user experience dan estetika visual. Menggunakan:
- HTML5 Semantik
- CSS3 Modern (Grid, Flexbox, Animations)
- Vanilla JavaScript (tanpa framework)
- DevIcons untuk ikon teknologi

## 📄 License

Bebas digunakan untuk keperluan pribadi dan komersial.

---

**Dibuat oleh Rava** | Portfolio © 2025
