import React, { useState } from 'react';
import { experiences } from '../data/portfolioData';
import { 
  Building2, 
  Calendar, 
  MapPin, 
  ChevronRight,
  Briefcase
} from 'lucide-react';

export default function Experience() {
  const [activeTab, setActiveTab] = useState('all');

  const filteredExperiences = experiences.filter((item) => {
    if (activeTab === 'all') return true;
    return item.category === activeTab;
  });

  return (
    <section id="experience" className="py-16 md:py-24 bg-white relative border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 border border-slate-300 text-[#012147] text-xs font-bold font-mono mb-3">
              <Briefcase className="w-3.5 h-3.5" />
              <span>TRACK RECORD</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#012147] tracking-tight">
              Pengalaman Kerja & Asistensi Lab
            </h2>
            <p className="mt-2 text-slate-600 text-sm sm:text-base max-w-xl">
              Rekam jejak profesional di BUMN ketenagalistrikan serta kontribusi akademik sebagai asisten praktikum di UGM.
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="mt-6 md:mt-0 flex items-center gap-1.5 p-1 rounded-xl bg-slate-100 border border-slate-200 self-start md:self-auto">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                activeTab === 'all'
                  ? 'bg-gradient-to-r from-[#F1B82D] to-[#E5A823] text-[#012147] shadow-sm'
                  : 'text-slate-600 hover:text-[#012147] hover:bg-white'
              }`}
            >
              Semua ({experiences.length})
            </button>
            <button
              onClick={() => setActiveTab('industry')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                activeTab === 'industry'
                  ? 'bg-gradient-to-r from-[#F1B82D] to-[#E5A823] text-[#012147] shadow-sm'
                  : 'text-slate-600 hover:text-[#012147] hover:bg-white'
              }`}
            >
              Magang Industri (3)
            </button>
            <button
              onClick={() => setActiveTab('academic')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                activeTab === 'academic'
                  ? 'bg-gradient-to-r from-[#F1B82D] to-[#E5A823] text-[#012147] shadow-sm'
                  : 'text-slate-600 hover:text-[#012147] hover:bg-white'
              }`}
            >
              Asisten Lab UGM (3)
            </button>
          </div>
        </div>

        {/* Experience Timeline Cards */}
        <div className="space-y-6">
          {filteredExperiences.map((exp, index) => (
            <div
              key={index}
              className="rounded-2xl bg-slate-50 hover:bg-white border border-slate-200/90 hover:border-[#F1B82D] p-6 sm:p-8 transition-all duration-300 shadow-sm hover:shadow-xl group"
            >
              <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 mb-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className="text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-full border border-slate-300 text-[#012147] bg-white shadow-2xs">
                      {exp.type}
                    </span>
                    {exp.category === 'industry' ? (
                      <span className="text-[11px] font-mono text-[#012147] bg-blue-50 px-2 py-0.5 rounded border border-blue-200 font-bold">
                        BUMN Energy Track
                      </span>
                    ) : (
                      <span className="text-[11px] font-mono text-amber-800 bg-amber-50 px-2 py-0.5 rounded border border-amber-200 font-bold">
                        Academic Teaching
                      </span>
                    )}
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-[#012147] group-hover:text-[#0D3B66] transition-colors">
                    {exp.role}
                  </h3>

                  <div className="flex items-center gap-2 text-slate-700 text-sm sm:text-base font-semibold mt-1">
                    <Building2 className="w-4 h-4 text-[#012147] shrink-0" />
                    <span>{exp.company}</span>
                  </div>
                </div>

                {/* Date & Location Badges */}
                <div className="flex flex-wrap lg:flex-col lg:items-end gap-2 text-xs font-mono text-slate-600">
                  <div className="flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-lg border border-slate-200 shadow-2xs">
                    <Calendar className="w-3.5 h-3.5 text-[#012147]" />
                    <span>{exp.period}</span>
                  </div>
                  <div className="flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-lg border border-slate-200 shadow-2xs">
                    <MapPin className="w-3.5 h-3.5 text-[#D92525]" />
                    <span>{exp.location}</span>
                  </div>
                </div>
              </div>

              {/* Summary */}
              <p className="text-xs sm:text-sm text-slate-600 italic mb-5 pl-3 border-l-2 border-[#F1B82D]">
                "{exp.summary}"
              </p>

              {/* Highlights Points */}
              <div className="space-y-2.5 mb-6">
                {exp.highlights.map((point, pIdx) => (
                  <div key={pIdx} className="flex items-start gap-2.5 text-slate-700 text-xs sm:text-sm leading-relaxed">
                    <span className="mt-1 p-0.5 rounded bg-slate-200 text-[#012147] shrink-0">
                      <ChevronRight className="w-3.5 h-3.5" />
                    </span>
                    <span>{point}</span>
                  </div>
                ))}
              </div>

              {/* Tools Tags */}
              <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-mono text-slate-500 font-bold mr-1">Applied Skills:</span>
                {exp.tools.map((tool, tIdx) => (
                  <span
                    key={tIdx}
                    className="text-xs px-2.5 py-1 rounded-md bg-white text-slate-700 border border-slate-200 font-mono font-medium shadow-2xs"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
