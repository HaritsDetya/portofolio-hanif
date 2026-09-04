import { useState } from "react";

const categories = [
  { id: "all", label: "Semua" },
  { id: "magang", label: "Magang BUMN" },
  { id: "asdos", label: "Asisten Lab" },
  { id: "pengabdian", label: "Kegiatan & Pengabdian" },
];

const photos = [
  // MAGANG - PERTAMINA
  {
    src: "/gallery/MAGANG/PERTAMINA/2016_0114_07235300.jpg",
    category: "magang",
    caption: "Magang Pertamina Geothermal Energy – Kamojang",
    location: "PT Pertamina Geothermal Energy, Kamojang",
  },
  {
    src: "/gallery/MAGANG/PERTAMINA/2016_0114_07251100.jpg",
    category: "magang",
    caption: "Observasi Lapangan Geothermal – Kamojang",
    location: "PT Pertamina Geothermal Energy, Kamojang",
  },
  {
    src: "/gallery/MAGANG/PERTAMINA/2016_0114_07364100.jpg",
    category: "magang",
    caption: "Kunjungan Fasilitas Produksi Geothermal",
    location: "PT Pertamina Geothermal Energy, Kamojang",
  },
  {
    src: "/gallery/MAGANG/PERTAMINA/2016_0114_07471500.jpg",
    category: "magang",
    caption: "Kegiatan Teknis Magang Pertamina",
    location: "PT Pertamina Geothermal Energy, Kamojang",
  },
  {
    src: "/gallery/MAGANG/PERTAMINA/2016_0114_08002600.jpg",
    category: "magang",
    caption: "Dokumentasi Magang Pertamina Geothermal",
    location: "PT Pertamina Geothermal Energy, Kamojang",
  },
  // MAGANG - UID
  {
    src: "/gallery/MAGANG/UID/1.jpeg",
    category: "magang",
    caption: "Magang PLN UID Jateng & DIY",
    location: "PLN UID Jawa Tengah & DIY",
  },
  {
    src: "/gallery/MAGANG/UID/2.jpeg",
    category: "magang",
    caption: "Kegiatan Magang PLN UID",
    location: "PLN UID Jawa Tengah & DIY",
  },
  {
    src: "/gallery/MAGANG/UID/3.jpeg",
    category: "magang",
    caption: "Observasi Sistem Distribusi PLN",
    location: "PLN UID Jawa Tengah & DIY",
  },
  {
    src: "/gallery/MAGANG/UID/4.jpeg",
    category: "magang",
    caption: "Dokumentasi Magang PLN UID",
    location: "PLN UID Jawa Tengah & DIY",
  },
  {
    src: "/gallery/MAGANG/UID/WhatsApp Image 2026-09-03 at 20.57.40.jpeg",
    category: "magang",
    caption: "Kunjungan Lapangan PLN UID Jateng & DIY",
    location: "PLN UID Jawa Tengah & DIY",
  },
  {
    src: "/gallery/MAGANG/UID/WhatsApp Image 2026-09-03 at 20.57.41.jpeg",
    category: "magang",
    caption: "Kegiatan Teknis Magang PLN UID",
    location: "PLN UID Jawa Tengah & DIY",
  },
  {
    src: "/gallery/MAGANG/UID/WhatsApp Image 2026-09-03 at 20.59.26.jpeg",
    category: "magang",
    caption: "Observasi Infrastruktur PLN UID",
    location: "PLN UID Jawa Tengah & DIY",
  },
  {
    src: "/gallery/MAGANG/UID/WhatsApp Image 2026-09-03 at 20.59.27.jpeg",
    category: "magang",
    caption: "Dokumentasi Kegiatan PLN UID",
    location: "PLN UID Jawa Tengah & DIY",
  },
  {
    src: "/gallery/MAGANG/UID/WhatsApp Image 2026-09-03 at 21.00.18.jpeg",
    category: "magang",
    caption: "Kunjungan Lapangan PLN UID",
    location: "PLN UID Jawa Tengah & DIY",
  },
  {
    src: "/gallery/MAGANG/UID/WhatsApp Image 2026-09-03 at 21.00.19.jpeg",
    category: "magang",
    caption: "Tim Magang PLN UID Jateng & DIY",
    location: "PLN UID Jawa Tengah & DIY",
  },
  {
    src: "/gallery/MAGANG/UID/WhatsApp Image 2026-09-03 at 21.00.20.jpeg",
    category: "magang",
    caption: "Studi Lapangan Sistem Distribusi",
    location: "PLN UID Jawa Tengah & DIY",
  },
  // MAGANG - ULTG
  {
    src: "/gallery/MAGANG/ULTG/GI.jpeg",
    category: "magang",
    caption: "Gardu Induk – PLN ULTG Surakarta",
    location: "PLN ULTG Surakarta",
  },
  {
    src: "/gallery/MAGANG/ULTG/GI 1.jpeg",
    category: "magang",
    caption: "Infrastruktur Gardu Induk Sragen",
    location: "PLN ULTG Surakarta",
  },
  {
    src: "/gallery/MAGANG/ULTG/Foto bareng.jpeg",
    category: "magang",
    caption: "Foto Bersama Tim PLN ULTG Surakarta",
    location: "PLN ULTG Surakarta",
  },
  {
    src: "/gallery/MAGANG/ULTG/WhatsApp Image 2026-09-04 at 11.27.01.jpeg",
    category: "magang",
    caption: "Observasi Teknis PLN ULTG",
    location: "PLN ULTG Surakarta",
  },
  {
    src: "/gallery/MAGANG/ULTG/WhatsApp Image 2026-09-04 at 11.27.27.jpeg",
    category: "magang",
    caption: "Kegiatan Magang PLN ULTG Surakarta",
    location: "PLN ULTG Surakarta",
  },
  // ASDOS
  {
    src: "/gallery/ASDOS/WhatsApp Image 2026-09-04 at 17.30.14.jpeg",
    category: "asdos",
    caption: "Asisten Praktikum Lab Teknik Elektro UGM",
    location: "Universitas Gadjah Mada",
  },
  {
    src: "/gallery/ASDOS/WhatsApp Image 2026-09-04 at 17.30.15.jpeg",
    category: "asdos",
    caption: "Kegiatan Praktikum Lab – UGM",
    location: "Universitas Gadjah Mada",
  },
  {
    src: "/gallery/ASDOS/WhatsApp Image 2026-09-04 at 17.32.18.jpeg",
    category: "asdos",
    caption: "Bimbingan Praktikum Mahasiswa",
    location: "Universitas Gadjah Mada",
  },
  {
    src: "/gallery/ASDOS/WhatsApp Image 2026-09-04 at 17.34.50.jpeg",
    category: "asdos",
    caption: "Dokumentasi Asisten Lab Teknik Elektro",
    location: "Universitas Gadjah Mada",
  },
  {
    src: "/gallery/ASDOS/WhatsApp Image 2026-09-04 at 17.34.501.jpeg",
    category: "asdos",
    caption: "Kegiatan Asisten Laboratorium UGM",
    location: "Universitas Gadjah Mada",
  },
  // PENGABDIAN
  {
    src: "/gallery/PENGABDIAN/20260807_104157.jpg",
    category: "pengabdian",
    caption: "Kegiatan Pengabdian Masyarakat",
    location: "Program Pengabdian Masyarakat",
  },
  {
    src: "/gallery/PENGABDIAN/20260807_111023.jpg",
    category: "pengabdian",
    caption: "Program Pengabdian Komunitas",
    location: "Program Pengabdian Masyarakat",
  },
  {
    src: "/gallery/PENGABDIAN/WhatsApp Image 2026-09-04 at 17.43.03.jpeg",
    category: "pengabdian",
    caption: "Dokumentasi Kegiatan Pengabdian",
    location: "Program Pengabdian Masyarakat",
  },
];

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [lightboxPhoto, setLightboxPhoto] = useState(null);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const filtered =
    activeCategory === "all"
      ? photos
      : photos.filter((p) => p.category === activeCategory);

  const openLightbox = (photo, index) => {
    setLightboxPhoto(photo);
    setLightboxIndex(index);
  };

  const closeLightbox = () => setLightboxPhoto(null);

  const prevPhoto = () => {
    const newIndex = (lightboxIndex - 1 + filtered.length) % filtered.length;
    setLightboxIndex(newIndex);
    setLightboxPhoto(filtered[newIndex]);
  };

  const nextPhoto = () => {
    const newIndex = (lightboxIndex + 1) % filtered.length;
    setLightboxIndex(newIndex);
    setLightboxPhoto(filtered[newIndex]);
  };

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) closeLightbox();
  };

  return (
    <section id="gallery" className="py-20 bg-slate-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-[#012147]/10 text-[#012147] px-4 py-2 rounded-full text-sm font-semibold mb-4">
            <span>📸</span> Galeri Dokumentasi
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#012147] mb-4">
            Dokumentasi Kegiatan & Pengalaman Lapangan
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Dokumentasi keterlibatan teknis dan profesional selama program magang BUMN, asisten laboratorium di lingkungan UGM, dan kegiatan pengabdian masyarakat.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {categories.map((cat) => {
            const count =
              cat.id === "all"
                ? photos.length
                : photos.filter((p) => p.category === cat.id).length;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 cursor-pointer ${
                  activeCategory === cat.id
                    ? "bg-[#012147] text-white shadow-md"
                    : "bg-white text-[#012147] border border-[#012147]/20 hover:border-[#012147]/50 hover:bg-[#012147]/5"
                }`}
              >
                {cat.label}
                <span
                  className={`ml-2 text-xs px-2 py-0.5 rounded-full ${
                    activeCategory === cat.id
                      ? "bg-white/20 text-white"
                      : "bg-[#012147]/10 text-[#012147]"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Photo Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {filtered.map((photo, index) => (
            <div
              key={`${photo.src}-${index}`}
              className="group cursor-pointer relative overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col"
              onClick={() => openLightbox(photo, index)}
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100 relative">
                <img
                  src={photo.src}
                  alt={photo.caption}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#012147]/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-3">
                  <p className="text-white text-xs font-semibold leading-tight line-clamp-2">
                    {photo.caption}
                  </p>
                  <p className="text-[#F1B82D] text-[11px] mt-0.5 line-clamp-1">
                    📍 {photo.location}
                  </p>
                </div>
                <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm rounded-full w-7 h-7 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow">
                  <svg
                    className="w-3.5 h-3.5 text-[#012147]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7"
                    />
                  </svg>
                </div>
              </div>
              <div className="p-3">
                <p className="text-slate-800 text-xs font-semibold line-clamp-1">
                  {photo.caption}
                </p>
                <p className="text-slate-500 text-[11px] truncate mt-0.5">
                  {photo.location}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Empty state */}
        {filtered.length === 0 && (
          <div className="text-center py-16 text-slate-400">
            <p className="text-4xl mb-3">📷</p>
            <p className="font-medium">Belum ada foto di kategori ini.</p>
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      {lightboxPhoto && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={handleBackdropClick}
        >
          {/* Close button */}
          <button
            onClick={closeLightbox}
            className="absolute top-4 right-4 bg-white/10 hover:bg-white/20 text-white rounded-full w-10 h-10 flex items-center justify-center transition-colors z-20 cursor-pointer"
            aria-label="Tutup"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {/* Prev button */}
          <button
            onClick={prevPhoto}
            className="absolute left-4 bg-white/10 hover:bg-white/20 text-white rounded-full w-11 h-11 flex items-center justify-center transition-colors z-20 cursor-pointer"
            aria-label="Sebelumnya"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          {/* Image Content */}
          <div className="flex flex-col items-center max-w-4xl w-full select-none">
            <img
              src={lightboxPhoto.src}
              alt={lightboxPhoto.caption}
              className="max-h-[75vh] w-auto max-w-full rounded-xl object-contain shadow-2xl"
            />
            <div className="mt-4 text-center">
              <p className="text-white font-semibold text-base sm:text-lg">
                {lightboxPhoto.caption}
              </p>
              <p className="text-[#F1B82D] text-sm mt-1">
                📍 {lightboxPhoto.location}
              </p>
              <p className="text-white/50 text-xs mt-2 font-mono">
                {lightboxIndex + 1} / {filtered.length}
              </p>
            </div>
          </div>

          {/* Next button */}
          <button
            onClick={nextPhoto}
            className="absolute right-4 bg-white/10 hover:bg-white/20 text-white rounded-full w-11 h-11 flex items-center justify-center transition-colors z-20 cursor-pointer"
            aria-label="Berikutnya"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      )}
    </section>
  );
}
