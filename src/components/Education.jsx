import React from 'react';
import { educationList, organizations } from '../data/portfolioData';
import { 
  GraduationCap, 
  Users, 
  Calendar, 
  MapPin, 
  Award, 
  BookOpen, 
  ChevronRight 
} from 'lucide-react';

export default function Education() {
  return (
    <section id="education" className="py-16 md:py-24 bg-[#040D1A] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#012147] border border-[#F1B82D]/40 text-[#F1B82D] text-xs font-mono mb-3">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>ACADEMIC & LEADERSHIP</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Pendidikan & Pengalaman Organisasi
          </h2>
          <p className="mt-3 text-slate-300 text-sm sm:text-base max-w-2xl">
            Landasan akademik yang solid di Universitas Gadjah Mada diimbangi dengan kepemimpinan dan manajemen organisasi mahasiswa.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Education (UGM) */}
          <div className="lg:col-span-7 space-y-6">
            <h3 className="text-xl font-bold text-white flex items-center gap-2 mb-4">
              <GraduationCap className="w-5 h-5 text-[#F1B82D]" />
              <span>Jenjang Pendidikan Tinggi</span>
            </h3>

            {educationList.map((edu, idx) => (
              <div
                key={idx}
                className="rounded-2xl bg-[#0A1B30]/90 border border-[#183860] hover:border-[#F1B82D]/40 p-6 sm:p-8 transition-all shadow-xl relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 transform translate-x-4 -translate-y-4 w-32 h-32 bg-[#F1B82D]/10 blur-2xl rounded-full pointer-events-none" />

                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-mono font-bold text-[#F1B82D] bg-[#012147] px-3 py-1 rounded-full border border-[#F1B82D]/30">
                    Sarjana Terapan (D4) • Telah Yudisium
                  </span>
                  
                  <div className="flex items-center gap-1.5 text-[#F1B82D] font-black text-sm bg-[#F1B82D]/10 px-3 py-1 rounded-full border border-[#F1B82D]/30">
                    <Award className="w-4 h-4" />
                    <span>IPK: {edu.gpa}</span>
                  </div>
                </div>

                <h4 className="text-xl font-bold text-white">
                  {edu.degree}
                </h4>
                <p className="text-sm font-bold text-[#F1B82D] mt-1">
                  {edu.institution}
                </p>
                <p className="text-xs text-slate-300">
                  {edu.department}
                </p>

                <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-slate-300 mt-3 pt-3 border-t border-[#183860]">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#F1B82D]" />
                    <span>{edu.period}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#D92525]" />
                    <span>{edu.location}</span>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed mt-4">
                  {edu.description}
                </p>

                {/* Relevant Coursework */}
                <div className="mt-5 pt-4 border-t border-[#183860]">
                  <p className="text-xs font-mono text-[#F1B82D] mb-2 flex items-center gap-1.5 font-bold">
                    <BookOpen className="w-3.5 h-3.5 text-[#F1B82D]" />
                    <span>Fokus Mata Kuliah Utama:</span>
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {edu.courses.map((course, cIdx) => (
                      <span
                        key={cIdx}
                        className="text-[11px] px-2.5 py-1 rounded-md bg-[#040D1A] text-slate-200 border border-[#183860]"
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                </div>

              </div>
            ))}
          </div>

          {/* Right Column: Organization Experience */}
          <div className="lg:col-span-5 space-y-6">
            <h3 className="text-xl font-bold text-white flex items-center gap-2 mb-4">
              <Users className="w-5 h-5 text-blue-400" />
              <span>Pengalaman Organisasi</span>
            </h3>

            <div className="space-y-4">
              {organizations.map((org, oIdx) => (
                <div
                  key={oIdx}
                  className="rounded-2xl bg-[#0A1B30]/90 border border-[#183860] hover:border-[#F1B82D]/40 p-6 transition-all shadow-xl"
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-xs font-bold text-[#F1B82D] bg-[#012147] px-2.5 py-0.5 rounded border border-[#F1B82D]/30">
                      {org.role}
                    </span>
                    <span className="text-[11px] font-mono text-slate-400">
                      {org.period}
                    </span>
                  </div>

                  <h4 className="text-base font-bold text-white">
                    {org.organization}
                  </h4>
                  <p className="text-xs text-slate-300 mb-4">
                    {org.location}
                  </p>

                  <div className="space-y-2">
                    {org.highlights.map((item, hIdx) => (
                      <div key={hIdx} className="flex items-start gap-2 text-xs text-slate-200 leading-relaxed">
                        <span className="mt-0.5 text-[#F1B82D] shrink-0">
                          <ChevronRight className="w-3.5 h-3.5" />
                        </span>
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
