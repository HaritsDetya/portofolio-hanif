import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';

export default function ExperienceCarousel({ photos, onPhotoClick }) {
  if (!photos || photos.length === 0) return null;

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  // Auto-slide every 4.5 seconds when not hovered
  useEffect(() => {
    if (photos.length <= 1 || isHovered) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % photos.length);
    }, 4500);

    return () => clearInterval(interval);
  }, [photos.length, isHovered]);

  const handlePrev = (e) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev - 1 + photos.length) % photos.length);
  };

  const handleNext = (e) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev + 1) % photos.length);
  };

  const currentPhoto = photos[currentIndex];

  return (
    <div
      className="relative mt-4 mb-2 rounded-xl overflow-hidden border border-slate-200 bg-slate-900 group select-none shadow-sm"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Main Image */}
      <div
        className="relative aspect-[16/9] sm:aspect-[21/9] md:aspect-[16/9] w-full overflow-hidden cursor-pointer"
        onClick={() => onPhotoClick && onPhotoClick(photos, currentIndex)}
        title="Klik untuk memperbesar foto"
      >
        <img
          key={currentPhoto.src}
          src={currentPhoto.src}
          alt={currentPhoto.caption || "Dokumentasi Kegiatan"}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          loading="lazy"
        />

        {/* Gradient Overlay for Caption */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-3.5 sm:p-4">
          <p className="text-white text-xs sm:text-sm font-semibold leading-snug drop-shadow-md">
            {currentPhoto.caption}
          </p>
        </div>

        {/* Top Badges */}
        <div className="absolute top-2.5 right-2.5 flex items-center gap-1.5">
          <span className="px-2 py-0.5 rounded-full bg-black/60 backdrop-blur-md text-white/90 text-[11px] font-mono border border-white/10">
            {currentIndex + 1} / {photos.length}
          </span>
          <button
            type="button"
            className="w-7 h-7 rounded-full bg-white/80 hover:bg-white text-slate-800 flex items-center justify-center transition-all opacity-80 hover:opacity-100 shadow"
            title="Perbesar foto"
            onClick={(e) => {
              e.stopPropagation();
              onPhotoClick && onPhotoClick(photos, currentIndex);
            }}
          >
            <Maximize2 className="w-3.5 h-3.5 text-[#012147]" />
          </button>
        </div>
      </div>

      {/* Navigation Arrows (visible on hover or always on touch) */}
      {photos.length > 1 && (
        <>
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Foto Sebelumnya"
            className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/80 hover:bg-white text-[#012147] flex items-center justify-center transition-all shadow-md opacity-80 group-hover:opacity-100 hover:scale-110 cursor-pointer z-10"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Foto Berikutnya"
            className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/80 hover:bg-white text-[#012147] flex items-center justify-center transition-all shadow-md opacity-80 group-hover:opacity-100 hover:scale-110 cursor-pointer z-10"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </>
      )}

      {/* Indicator Dots */}
      {photos.length > 1 && (
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex items-center gap-1.5 z-10">
          {photos.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setCurrentIndex(idx);
              }}
              aria-label={`Ke foto ${idx + 1}`}
              className={`transition-all rounded-full ${
                idx === currentIndex
                  ? "w-5 h-1.5 bg-[#F1B82D]"
                  : "w-1.5 h-1.5 bg-white/50 hover:bg-white/90"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
