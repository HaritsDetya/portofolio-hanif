# Website Portofolio Muhamad Hanif Rahman Aziz ⚡

Website portofolio interaktif dan modern untuk **Muhamad Hanif Rahman Aziz** (Mahasiswa Sarjana Terapan Teknik Elektro UGM semester 8) dengan spesialisasi di bidang **Sistem Tenaga Listrik, Proteksi & Gardu Induk 150 kV, Perencanaan Distribusi, dan Integrasi Energi Terbarukan (PLTS & BESS)**.

---

## 🚀 Fitur Utama

- **Hero & Profile Showcase**: Menampilkan foto formal, status akademik UGM semester 8, IPK 3.77, dan tombol aksi langsung (WhatsApp, Download CV, LinkedIn).
- **Statistik & Pencapaian**: Counter interaktif untuk pengalaman industri (PLN & Pertamina), asisten lab, dan penguasaan tools.
- **Pilar Spesialisasi**: 3 fokus keahlian rekayasa (Power Distribution & Load Flow, Protection & High-Voltage Maintenance, Clean Energy & BESS).
- **Interactive Experience Timeline**: Filter pengalaman (Semua, Magang Industri BUMN, Asisten Lab UGM) lengkap dengan poin pencapaian rekayasa.
- **Skills Matrix**: Kategori software simulasi (DIgSILENT, ETAP, HOMER Pro, DIALux), hardware/CAD (AutoCAD, PLC, KiCad), pemrograman (Python, MATLAB), serta soft skills.
- **Pendidikan & Organisasi**: Riwayat studi UGM beserta mata kuliah kunci, dan kepengurusan di HMTE UGM & KMINTRO.
- **Kontak Terintegrasi**: Direct Chat WhatsApp dengan custom composer pesan, copy-to-clipboard email instan, dan tautan LinkedIn.
- **Dark/Light Mode**: Dukungan mode gelap/terang bernuansa energi listrik modern.
- **File Resume PDF Siap Unduh**: File CV asli tersemat di tombol *Download CV*.

---

## 🛠️ Cara Menjalankan Project

### 1. Menjalankan Mode Development
```bash
npm run dev
```
Buka browser pada: `http://localhost:5173`

### 2. Membangun untuk Production (Build)
```bash
npm run build
```
Output siap deploy akan berada di folder `dist/`.

---

## 📝 Cara Mengupdate Data Portofolio

Semua data profil, pengalaman, keahlian, dan kontak terpusat di satu file:
👉 **`src/data/portfolioData.js`**

Anda dapat dengan mudah menambahkan atau mengubah:
- Judul Tugas Akhir / Skripsi jika sudah final.
- Pengalaman kerja / magang baru.
- Sertifikat atau keahlian tambahan.
- Foto profil (`public/profile.jpg`) atau file CV (`public/Muhamad-Hanif-Rahman-Aziz-Resume.pdf`).

---

## 🌐 Panduan Deploy (Online Gratis)

### Deploy ke Vercel:
1. Upload folder ini ke repositori GitHub.
2. Buka [vercel.com](https://vercel.com) dan hubungkan akun GitHub Anda.
3. Import repositori `portofolio-hanif` dan klik **Deploy** (Vercel otomatis mendeteksi konfigurasi Vite).
