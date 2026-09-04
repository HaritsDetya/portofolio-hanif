import React from 'react';
import { personalInfo } from '../data/portfolioData';
import { 
  Download, 
  Linkedin, 
  MessageCircle, 
  MapPin, 
  GraduationCap, 
  Award, 
  Zap, 
  Sparkles,
  ShieldCheck,
  BookOpen
} from 'lucide-react';

export default function Hero() {
  return (
    <section id="about" className="relative min-h-screen pt-28 pb-16 md:pt-36 md:pb-24 flex items-center justify-center overflow-hidden bg-gradient-to-b from-white via-slate-50 to-slate-100/60">
      {/* Background Decorative Gradients & Grid */}
      <div className="absolute inset-0 bg-grid-pattern opacity-80 pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-[#012147]/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-[#F1B82D]/10 blur-[100px] rounded-full pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Bio & Intro */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            
            {/* Status Pill Badges */}
            <div className="flex flex-wrap items-center gap-2.5 mb-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#F1B82D] text-[#012147] text-xs font-bold font-mono shadow-sm">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>Lulusan Sarjana Terapan UGM • Telah Yudisium</span>
              </div>
              <a
                href="#featured-project"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-blue-50 hover:bg-blue-100 border border-blue-200 text-[#012147] text-xs font-bold transition-all shadow-xs"
              >
                <Zap className="w-3.5 h-3.5 text-[#B8860B] fill-[#F1B82D]" />
                <span>Proyek Terkini: PLTS 242 Desa (PLN Enjiniring)</span>
              </a>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#012147] leading-[1.15] mb-4">
              Hi, saya <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#012147] via-[#0D3B66] to-[#B8860B]">{personalInfo.name}</span>
            </h1>

            {/* Sub-headline / Role */}
            <div className="flex flex-wrap items-center gap-2 text-slate-700 text-base sm:text-lg font-semibold mb-5">
              <span className="text-[#0D3B66]">{personalInfo.role}</span>
              <span className="text-slate-400">•</span>
              <span>UGM SV</span>
              <span className="text-slate-400">•</span>
              <span className="inline-flex items-center gap-1 text-[#012147] bg-[#F1B82D]/20 px-2.5 py-0.5 rounded-md text-sm font-bold border border-[#F1B82D]/60">
                <Award className="w-3.5 h-3.5 text-[#B8860B]" />
                IPK {personalInfo.gpa}
              </span>
            </div>

            {/* Description Paragraph */}
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-8 max-w-2xl font-normal">
              Fokus mendalam pada <strong className="text-slate-900 font-bold">Sistem Tenaga Listrik, Proteksi & Gardu Induk 150 kV, Optimasi Distribusi PSO</strong>, dan <strong className="text-slate-900 font-bold">Simulasi EBT (PVsyst, PLTS & BESS)</strong>. Berpengalaman riset rekonfigurasi jaringan GI Sragen, perencanaan PLTS 242 desa untuk PT PLN Enjiniring, serta magang di PT PLN (UID Jateng & ULTG Surakarta) dan PT Pertamina Geothermal Energy.
            </p>

            {/* Quick Meta Location & Education */}
            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600 font-semibold mb-8 pb-6 border-b border-slate-200 w-full">
              <div className="flex items-center gap-1.5">
                <GraduationCap className="w-4 h-4 text-[#012147]" />
                <span>Teknologi Rekayasa Elektro, UGM</span>
              </div>
              <div className="flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-[#D92525]" />
                <span>Yogyakarta, Indonesia</span>
              </div>
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>Siap Kerja Full-Time / MT / OJT</span>
              </div>
            </div>

            {/* CTAs Button Group */}
            <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
              <a
                href="#featured-project"
                className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#012147] hover:bg-[#0D3B66] text-white font-extrabold text-sm hover:-translate-y-0.5 transition-all shadow-md shadow-[#012147]/20 w-full sm:w-auto"
              >
                <Zap className="w-4 h-4 fill-[#F1B82D] text-[#F1B82D]" />
                <span>Proyek Terkini (PLTS)</span>
              </a>

              <a
                href="#capstone"
                className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-[#F1B82D] to-[#E5A823] hover:from-[#E5A823] hover:to-[#D49517] text-[#012147] font-extrabold text-sm hover:-translate-y-0.5 transition-all shadow-md shadow-[#F1B82D]/20 w-full sm:w-auto"
              >
                <BookOpen className="w-4 h-4 stroke-[2.5]" />
                <span>Riset Skripsi (PSO)</span>
              </a>

              <a
                href={personalInfo.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 text-[#012147] font-bold text-sm hover:-translate-y-0.5 transition-all shadow-xs w-full sm:w-auto"
              >
                <MessageCircle className="w-4 h-4 text-emerald-600" />
                <span>Hubungi via WhatsApp</span>
              </a>

              <a
                href={personalInfo.resumePdf}
                download="Muhamad-Hanif-Rahman-Aziz-Resume.pdf"
                className="p-3 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 text-slate-700 hover:text-[#012147] transition-colors hidden sm:flex items-center justify-center shadow-xs"
                title="Download CV (PDF)"
              >
                <Download className="w-5 h-5" />
              </a>

              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 text-slate-700 hover:text-[#012147] transition-colors hidden sm:flex items-center justify-center shadow-xs"
                title="LinkedIn Profile"
              >
                <Linkedin className="w-5 h-5 text-[#0A66C2]" />
              </a>
            </div>

          </div>

          {/* Right Column: Profile Photo Card for Light Theme */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end relative">
            
            <div className="relative w-full max-w-[340px] sm:max-w-[370px]">
              
              {/* Decorative Glow Border */}
              <div className="absolute -inset-1.5 bg-gradient-to-tr from-[#F1B82D] via-[#012147]/20 to-[#0D3B66]/30 rounded-3xl blur-md opacity-60 transition duration-500" />
              
              {/* Card Container */}
              <div className="relative rounded-2xl bg-white p-3.5 border border-slate-200 shadow-xl overflow-hidden">
                
                {/* Photo with Overlay */}
                <div className="relative rounded-xl overflow-hidden aspect-[4/5] bg-slate-100 flex items-center justify-center">
                  <img
                    src={personalInfo.profileImage}
                    alt={personalInfo.name}
                    className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.style.display = 'none';
                    }}
                  />
                  
                  {/* Bottom Photo Overlay Tag */}
                  <div className="absolute bottom-3 left-3 right-3 p-3 rounded-lg bg-white/95 backdrop-blur-md border border-slate-200/90 shadow-sm">
                    <p className="text-xs font-extrabold text-[#012147] leading-tight">Muhamad Hanif Rahman Aziz</p>
                    <p className="text-[11px] text-[#B8860B] font-mono font-semibold mt-0.5">Teknologi Rekayasa Elektro • UGM</p>
                  </div>
                </div>

                {/* Highlight Badges Below Photo */}
                <div className="mt-3.5 grid grid-cols-2 gap-2">
                  <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center gap-2">
                    <div className="p-1.5 rounded-lg bg-[#012147] text-[#F1B82D]">
                      <Zap className="w-3.5 h-3.5 fill-[#F1B82D]" />
                    </div>
                    <div>
                      <p className="text-[10px] text-slate-500 uppercase font-mono font-bold">Skripsi</p>
                      <p className="text-xs font-bold text-[#012147]">PSO GI Sragen</p>
                    </div>
                  </div>

                  <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center gap-2">
                    <div className="p-1.5 rounded-lg bg-[#0D3B66] text-white">
                      <Sparkles className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <p className="text-[10px] text-slate-500 uppercase font-mono font-bold">Magang</p>
                      <p className="text-xs font-bold text-[#012147]">PLN & Pertamina</p>
                    </div>
                  </div>
                </div>

              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
