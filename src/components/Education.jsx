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
    <section id="education" className="py-16 md:py-24 bg-white relative border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 border border-slate-300 text-[#012147] text-xs font-bold font-mono mb-3">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>ACADEMIC & LEADERSHIP</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#012147] tracking-tight">
            Pendidikan & Pengalaman Organisasi
          </h2>
          <p className="mt-3 text-slate-600 text-sm sm:text-base max-w-2xl">
            Landasan akademik yang solid di Universitas Gadjah Mada diimbangi dengan kepemimpinan dan manajemen organisasi mahasiswa.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Education (UGM) */}
          <div className="lg:col-span-7 space-y-6">
            <h3 className="text-xl font-bold text-[#012147] flex items-center gap-2 mb-4">
              <GraduationCap className="w-5 h-5 text-[#012147]" />
              <span>Jenjang Pendidikan Tinggi</span>
            </h3>

            {educationList.map((edu, idx) => (
              <div
                key={idx}
                className="rounded-2xl bg-slate-50 border border-slate-200 hover:border-[#F1B82D] p-6 sm:p-8 transition-all shadow-md shadow-slate-100 relative overflow-hidden"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-mono font-bold text-[#012147] bg-white px-3 py-1 rounded-full border border-slate-200 shadow-2xs">
                    Sarjana Terapan (S.Tr.T.) • Telah Yudisium
                  </span>
                  
                  <div className="flex items-center gap-1.5 text-[#012147] font-extrabold text-sm bg-[#F1B82D]/20 px-3 py-1 rounded-full border border-[#F1B82D]/60">
                    <Award className="w-4 h-4 text-[#B8860B]" />
                    <span>IPK: {edu.gpa}</span>
                  </div>
                </div>

                <h4 className="text-xl font-extrabold text-[#012147]">
                  {edu.degree}
                </h4>
                <p className="text-sm font-bold text-[#0D3B66] mt-1">
                  {edu.institution}
                </p>
                <p className="text-xs text-slate-500">
                  {edu.department}
                </p>

                <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-slate-600 mt-3 pt-3 border-t border-slate-200">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#012147]" />
                    <span>{edu.period}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#D92525]" />
                    <span>{edu.location}</span>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mt-4">
                  {edu.description}
                </p>

                {/* Relevant Coursework */}
                <div className="mt-5 pt-4 border-t border-slate-200">
                  <p className="text-xs font-mono text-[#012147] mb-2 flex items-center gap-1.5 font-bold">
                    <BookOpen className="w-3.5 h-3.5 text-[#012147]" />
                    <span>Fokus Mata Kuliah Utama:</span>
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {edu.courses.map((course, cIdx) => (
                      <span
                        key={cIdx}
                        className="text-[11px] px-2.5 py-1 rounded-md bg-white text-slate-700 border border-slate-200 shadow-2xs font-medium"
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
            <h3 className="text-xl font-bold text-[#012147] flex items-center gap-2 mb-4">
              <Users className="w-5 h-5 text-[#0D3B66]" />
              <span>Pengalaman Organisasi</span>
            </h3>

            <div className="space-y-4">
              {organizations.map((org, oIdx) => (
                <div
                  key={oIdx}
                  className="rounded-2xl bg-slate-50 border border-slate-200 hover:border-slate-300 p-6 transition-all shadow-sm"
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-xs font-bold text-[#012147] bg-white px-2.5 py-0.5 rounded border border-slate-200 shadow-2xs">
                      {org.role}
                    </span>
                    <span className="text-[11px] font-mono text-slate-500 font-semibold">
                      {org.period}
                    </span>
                  </div>

                  <h4 className="text-base font-bold text-[#012147]">
                    {org.organization}
                  </h4>
                  <p className="text-xs text-slate-500 mb-4">
                    {org.location}
                  </p>

                  <div className="space-y-2">
                    {org.highlights.map((item, hIdx) => (
                      <div key={hIdx} className="flex items-start gap-2 text-xs text-slate-600 leading-relaxed">
                        <span className="mt-0.5 text-[#012147] shrink-0 font-bold">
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
