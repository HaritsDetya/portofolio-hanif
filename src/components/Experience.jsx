import React, { useState } from 'react';
import { experiences } from '../data/portfolioData';
import ExperienceCarousel from './ExperienceCarousel';
import { 
  Building2, 
  Calendar, 
  MapPin, 
  ChevronRight,
  Briefcase,
  Users,
  GraduationCap,
  HeartHandshake,
  X,
  ChevronLeft
} from 'lucide-react';

export default function Experience() {
  const [activeTab, setActiveTab] = useState('all');
  const [lightboxState, setLightboxState] = useState({
    isOpen: false,
    photos: [],
    index: 0
  });

  const filteredExperiences = experiences.filter((item) => {
    if (activeTab === 'all') return true;
    return item.category === activeTab;
  });

  const handleOpenLightbox = (photos, index) => {
    setLightboxState({
      isOpen: true,
      photos,
      index
    });
  };

  const handleCloseLightbox = () => {
    setLightboxState((prev) => ({ ...prev, isOpen: false }));
  };

  const handlePrevLightbox = () => {
    setLightboxState((prev) => ({
      ...prev,
      index: (prev.index - 1 + prev.photos.length) % prev.photos.length
    }));
  };

  const handleNextLightbox = () => {
    setLightboxState((prev) => ({
      ...prev,
      index: (prev.index + 1) % prev.photos.length
    }));
  };

  const industryCount = experiences.filter(e => e.category === 'industry').length;
  const communityCount = experiences.filter(e => e.category === 'community').length;
  const academicCount = experiences.filter(e => e.category === 'academic').length;

  return (
    <section id="experience" className="py-16 md:py-24 bg-white relative border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 border border-slate-300 text-[#012147] text-xs font-bold font-mono mb-3">
              <Briefcase className="w-3.5 h-3.5" />
              <span>PROFESSIONAL & COMMUNITY TRACK RECORD</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#012147] tracking-tight">
              Pengalaman Kerja, Pengabdian & Asistensi Lab
            </h2>
            <p className="mt-2 text-slate-600 text-sm sm:text-base max-w-2xl">
              Rekam jejak profesional di BUMN ketenagalistrikan, kontribusi pengabdian masyarakat (KKN-PPM & edukasi keselamatan listrik), serta pengalaman sebagai asisten laboratorium di lingkungan UGM.
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-slate-100 border border-slate-200 self-start lg:self-auto">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'all'
                  ? 'bg-[#012147] text-white shadow-sm'
                  : 'text-slate-600 hover:text-[#012147] hover:bg-white'
              }`}
            >
              Semua ({experiences.length})
            </button>
            <button
              onClick={() => setActiveTab('industry')}
              className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'industry'
                  ? 'bg-[#012147] text-white shadow-sm'
                  : 'text-slate-600 hover:text-[#012147] hover:bg-white'
              }`}
            >
              Magang BUMN ({industryCount})
            </button>
            <button
              onClick={() => setActiveTab('community')}
              className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'community'
                  ? 'bg-[#012147] text-white shadow-sm'
                  : 'text-slate-600 hover:text-[#012147] hover:bg-white'
              }`}
            >
              Pengabdian Masyarakat ({communityCount})
            </button>
            <button
              onClick={() => setActiveTab('academic')}
              className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'academic'
                  ? 'bg-[#012147] text-white shadow-sm'
                  : 'text-slate-600 hover:text-[#012147] hover:bg-white'
              }`}
            >
              Asisten Lab UGM ({academicCount})
            </button>
          </div>
        </div>

        {/* Experience Cards */}
        <div className="space-y-8">
          {filteredExperiences.map((exp) => (
            <div
              key={exp.id}
              className="rounded-2xl bg-slate-50 hover:bg-white border border-slate-200/90 hover:border-[#012147]/40 p-6 sm:p-8 transition-all duration-300 shadow-sm hover:shadow-xl group"
            >
              <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 mb-4">
                <div className="flex-1">
                  {/* Category Badges */}
                  <div className="flex flex-wrap items-center gap-2 mb-2.5">
                    <span className="text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-full border border-slate-300 text-[#012147] bg-white shadow-2xs">
                      {exp.type}
                    </span>
                    {exp.category === 'industry' && (
                      <span className="text-[11px] font-mono text-[#012147] bg-blue-100/70 px-2.5 py-0.5 rounded-full border border-blue-200 font-bold flex items-center gap-1">
                        <Building2 className="w-3 h-3" />
                        BUMN Energy Track
                      </span>
                    )}
                    {exp.category === 'community' && (
                      <span className="text-[11px] font-mono text-emerald-800 bg-emerald-100/70 px-2.5 py-0.5 rounded-full border border-emerald-200 font-bold flex items-center gap-1">
                        <HeartHandshake className="w-3 h-3" />
                        Community Service & Electrification
                      </span>
                    )}
                    {exp.category === 'academic' && (
                      <span className="text-[11px] font-mono text-amber-900 bg-amber-100/70 px-2.5 py-0.5 rounded-full border border-amber-200 font-bold flex items-center gap-1">
                        <GraduationCap className="w-3 h-3" />
                        UGM Academic Laboratory
                      </span>
                    )}
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-[#012147] group-hover:text-[#0D3B66] transition-colors">
                    {exp.role}
                  </h3>

                  <div className="flex flex-wrap items-center gap-y-1 gap-x-4 mt-2 text-xs sm:text-sm text-slate-600 font-medium">
                    <span className="flex items-center gap-1 text-[#012147] font-semibold">
                      <Building2 className="w-4 h-4 text-[#012147]" />
                      {exp.company}
                    </span>
                    <span className="flex items-center gap-1 text-slate-500">
                      <MapPin className="w-3.5 h-3.5 text-slate-400" />
                      {exp.location}
                    </span>
                    <span className="flex items-center gap-1 text-slate-500 font-mono">
                      <Calendar className="w-3.5 h-3.5 text-slate-400" />
                      {exp.period}
                    </span>
                  </div>
                </div>
              </div>

              {/* Summary Description */}
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-5">
                {exp.summary}
              </p>

              {/* Two Column Layout: Highlights & Photo Carousel */}
              <div className={`grid grid-cols-1 ${exp.photos && exp.photos.length > 0 ? 'lg:grid-cols-12 gap-8' : ''} items-start`}>
                
                {/* Highlights */}
                <div className={exp.photos && exp.photos.length > 0 ? 'lg:col-span-7 space-y-3' : 'space-y-3'}>
                  <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                    Tanggung Jawab & Kontribusi Kunci
                  </h4>
                  {exp.highlights.map((highlight, hIndex) => (
                    <div key={hIndex} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 leading-relaxed">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#012147] mt-2 flex-shrink-0" />
                      <span>{highlight}</span>
                    </div>
                  ))}

                  {/* Skills / Tools tags */}
                  <div className="pt-3 flex flex-wrap gap-1.5">
                    {exp.tools.map((tool, tIndex) => (
                      <span
                        key={tIndex}
                        className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-white border border-slate-200 text-slate-700 shadow-2xs"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Photo Carousel for this Experience */}
                {exp.photos && exp.photos.length > 0 && (
                  <div className="lg:col-span-5">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                        Dokumentasi Kegiatan ({exp.photos.length} Foto)
                      </span>
                      <span className="text-[11px] text-slate-400 font-mono italic">
                        Otomatis Bergeser
                      </span>
                    </div>
                    <ExperienceCarousel 
                      photos={exp.photos} 
                      onPhotoClick={handleOpenLightbox} 
                    />
                  </div>
                )}

              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      {lightboxState.isOpen && lightboxState.photos.length > 0 && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 select-none"
          onClick={handleCloseLightbox}
        >
          {/* Close Button */}
          <button
            type="button"
            onClick={handleCloseLightbox}
            className="absolute top-4 right-4 bg-white/10 hover:bg-white/25 text-white rounded-full w-10 h-10 flex items-center justify-center transition-colors z-20 cursor-pointer"
            aria-label="Tutup"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Prev Button */}
          {lightboxState.photos.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handlePrevLightbox();
              }}
              className="absolute left-4 bg-white/10 hover:bg-white/25 text-white rounded-full w-11 h-11 flex items-center justify-center transition-colors z-20 cursor-pointer"
              aria-label="Sebelumnya"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
          )}

          {/* Lightbox Content */}
          <div 
            className="flex flex-col items-center max-w-4xl w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={lightboxState.photos[lightboxState.index]?.src}
              alt={lightboxState.photos[lightboxState.index]?.caption}
              className="max-h-[75vh] w-auto max-w-full rounded-xl object-contain shadow-2xl"
            />
            <div className="mt-4 text-center">
              <p className="text-white font-semibold text-base sm:text-lg">
                {lightboxState.photos[lightboxState.index]?.caption}
              </p>
              <p className="text-[#F1B82D] text-xs font-mono mt-1">
                Foto {lightboxState.index + 1} dari {lightboxState.photos.length}
              </p>
            </div>
          </div>

          {/* Next Button */}
          {lightboxState.photos.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleNextLightbox();
              }}
              className="absolute right-4 bg-white/10 hover:bg-white/25 text-white rounded-full w-11 h-11 flex items-center justify-center transition-colors z-20 cursor-pointer"
              aria-label="Berikutnya"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          )}
        </div>
      )}
    </section>
  );
}
