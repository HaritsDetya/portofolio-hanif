import React from 'react';
import { personalInfo } from '../data/portfolioData';
import { 
  Download, 
  Linkedin, 
  Mail, 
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
    <section id="about" className="relative min-h-screen pt-28 pb-16 md:pt-36 md:pb-24 flex items-center justify-center overflow-hidden">
      {/* Background Decorative Gradients & Glows */}
      <div className="absolute inset-0 bg-grid-pattern opacity-70 pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-[#012147]/40 blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-[#F1B82D]/10 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Bio & Intro */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            
            {/* Status Pill Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0A1B30]/90 border border-[#F1B82D]/40 text-[#F1B82D] text-xs font-mono mb-6 shadow-md shadow-[#F1B82D]/5">
              <span className="w-2 h-2 rounded-full bg-[#F1B82D] animate-pulse" />
              <span>Lulusan Sarjana Terapan UGM • Telah Yudisium</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.15] mb-4">
              Hi, saya <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-[#F5C247] to-[#F1B82D]">{personalInfo.name}</span>
            </h1>

            {/* Sub-headline / Role */}
            <div className="flex flex-wrap items-center gap-2 text-slate-300 text-base sm:text-lg font-medium mb-5">
              <span className="text-blue-300 font-semibold">{personalInfo.role}</span>
              <span className="text-slate-600">•</span>
              <span className="text-slate-300">UGM SV</span>
              <span className="text-slate-600">•</span>
              <span className="inline-flex items-center gap-1 text-[#F1B82D] bg-[#F1B82D]/10 px-2.5 py-0.5 rounded-md text-sm font-bold border border-[#F1B82D]/30">
                <Award className="w-3.5 h-3.5" />
                IPK {personalInfo.gpa}
              </span>
            </div>

            {/* Description Paragraph */}
            <p className="text-slate-300/90 text-sm sm:text-base leading-relaxed mb-8 max-w-2xl">
              Fokus mendalam pada <strong className="text-white font-semibold">Sistem Tenaga Listrik, Proteksi & Gardu Induk 150 kV, Optimasi Distribusi PSO</strong>, dan <strong className="text-white font-semibold">Simulasi EBT (PVsyst, PLTS & BESS)</strong>. Berpengalaman riset rekonfigurasi jaringan GI Sragen dan magang industri di PT PLN (UID Jateng & ULTG Surakarta) serta PT Pertamina Geothermal Energy.
            </p>

            {/* Quick Meta Location & Education */}
            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-300 font-medium mb-8 pb-6 border-b border-[#183860] w-full">
              <div className="flex items-center gap-1.5">
                <GraduationCap className="w-4 h-4 text-[#F1B82D]" />
                <span>Teknologi Rekayasa Elektro, UGM</span>
              </div>
              <div className="flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-[#D92525]" />
                <span>Yogyakarta, Indonesia</span>
              </div>
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Siap Kerja Full-Time / MT / OJT</span>
              </div>
            </div>

            {/* CTAs Button Group */}
            <div className="flex flex-wrap items-center gap-3.5 w-full sm:w-auto">
              <a
                href="#capstone"
                className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-[#F1B82D] via-[#F5C247] to-[#E5A823] hover:from-[#E5A823] hover:to-[#D99A15] text-[#040D1A] font-extrabold text-sm shadow-lg shadow-[#F1B82D]/20 hover:shadow-[#F1B82D]/40 hover:-translate-y-0.5 transition-all w-full sm:w-auto"
              >
                <BookOpen className="w-4 h-4 stroke-[2.5]" />
                <span>Lihat Riset Skripsi (PSO)</span>
              </a>

              <a
                href={personalInfo.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#0A1B30] hover:bg-[#0E2440] border border-[#183860] text-slate-200 hover:text-white font-semibold text-sm hover:-translate-y-0.5 transition-all w-full sm:w-auto"
              >
                <MessageCircle className="w-4 h-4 text-emerald-400" />
                <span>Hubungi via WhatsApp</span>
              </a>

              <a
                href={personalInfo.resumePdf}
                download="Muhamad-Hanif-Rahman-Aziz-Resume.pdf"
                className="p-3 rounded-xl bg-[#0A1B30] hover:bg-[#0E2440] border border-[#183860] text-slate-300 hover:text-[#F1B82D] transition-colors hidden sm:flex items-center justify-center"
                title="Download CV (PDF)"
              >
                <Download className="w-5 h-5" />
              </a>

              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl bg-[#0A1B30] hover:bg-[#0E2440] border border-[#183860] text-slate-300 hover:text-[#F1B82D] transition-colors hidden sm:flex items-center justify-center"
                title="LinkedIn Profile"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>

          </div>

          {/* Right Column: Profile Photo Card with UGM Navy & Gold Highlights */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end relative">
            
            {/* Glow Aura Frame */}
            <div className="relative w-full max-w-[340px] sm:max-w-[370px]">
              
              {/* Decorative background glow shape */}
              <div className="absolute -inset-1.5 bg-gradient-to-tr from-[#F1B82D] via-[#012147] to-[#0D3B66] rounded-3xl blur-md opacity-70 group-hover:opacity-100 transition duration-1000" />
              
              {/* Card Container */}
              <div className="relative rounded-2xl bg-[#0A1B30] p-3.5 border border-[#183860] shadow-2xl overflow-hidden">
                
                {/* Photo with Overlay Gradient */}
                <div className="relative rounded-xl overflow-hidden aspect-[4/5] bg-[#040D1A] flex items-center justify-center">
                  <img
                    src={personalInfo.profileImage}
                    alt={personalInfo.name}
                    className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.style.display = 'none';
                    }}
                  />
                  
                  {/* Subtle inner top and bottom shadow */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#040D1A] via-transparent to-transparent opacity-85" />
                  
                  {/* Bottom Photo Overlay Tag */}
                  <div className="absolute bottom-3 left-3 right-3 p-3 rounded-lg bg-[#040D1A]/90 backdrop-blur-md border border-[#183860]">
                    <p className="text-xs font-bold text-white leading-tight">Muhamad Hanif Rahman Aziz</p>
                    <p className="text-[11px] text-[#F1B82D] font-mono mt-0.5">Teknologi Rekayasa Elektro • UGM</p>
                  </div>
                </div>

                {/* Floating Highlight Badges */}
                <div className="mt-3.5 grid grid-cols-2 gap-2">
                  <div className="p-2.5 rounded-xl bg-[#040D1A]/90 border border-[#183860] flex items-center gap-2">
                    <div className="p-1.5 rounded-lg bg-[#012147] text-[#F1B82D] border border-[#F1B82D]/30">
                      <Zap className="w-3.5 h-3.5 fill-[#F1B82D]" />
                    </div>
                    <div>
                      <p className="text-[10px] text-slate-400 uppercase font-mono">Skripsi</p>
                      <p className="text-xs font-semibold text-slate-200">PSO GI Sragen</p>
                    </div>
                  </div>

                  <div className="p-2.5 rounded-xl bg-[#040D1A]/90 border border-[#183860] flex items-center gap-2">
                    <div className="p-1.5 rounded-lg bg-[#012147] text-blue-300 border border-blue-500/30">
                      <Sparkles className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <p className="text-[10px] text-slate-400 uppercase font-mono">Magang BUMN</p>
                      <p className="text-xs font-semibold text-slate-200">PLN & Pertamina</p>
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
