import React, { useState } from 'react';
import { experiences } from '../data/portfolioData';
import { 
  Building2, 
  Calendar, 
  MapPin, 
  CheckCircle, 
  Sparkles, 
  ChevronRight,
  GraduationCap,
  Briefcase
} from 'lucide-react';

export default function Experience() {
  const [activeTab, setActiveTab] = useState('all');

  const filteredExperiences = experiences.filter((item) => {
    if (activeTab === 'all') return true;
    return item.category === activeTab;
  });

  return (
    <section id="experience" className="py-16 md:py-24 bg-slate-900/30 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono mb-3">
              <Briefcase className="w-3.5 h-3.5" />
              <span>TRACK RECORD</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Pengalaman Kerja & Asistensi Lab
            </h2>
            <p className="mt-2 text-slate-400 text-sm sm:text-base max-w-xl">
              Rekam jejak profesional di BUMN ketenagalistrikan serta kontribusi akademik sebagai asisten praktikum di UGM.
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="mt-6 md:mt-0 flex items-center gap-1.5 p-1 rounded-xl bg-slate-900 border border-slate-800 self-start md:self-auto">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeTab === 'all'
                  ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 shadow-sm'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              Semua ({experiences.length})
            </button>
            <button
              onClick={() => setActiveTab('industry')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeTab === 'industry'
                  ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 shadow-sm'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              Magang Industri (3)
            </button>
            <button
              onClick={() => setActiveTab('academic')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeTab === 'academic'
                  ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 shadow-sm'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800'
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
              className="rounded-2xl bg-slate-900/90 hover:bg-slate-900 border border-slate-800 hover:border-slate-700 p-6 sm:p-8 transition-all duration-300 shadow-xl group"
            >
              <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 mb-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className={`text-[11px] font-mono font-semibold px-2.5 py-0.5 rounded-full border ${exp.logoColor}`}>
                      {exp.type}
                    </span>
                    {exp.category === 'industry' ? (
                      <span className="text-[11px] font-mono text-cyan-400 bg-cyan-950/50 px-2 py-0.5 rounded border border-cyan-900">
                        BUMN Energy Track
                      </span>
                    ) : (
                      <span className="text-[11px] font-mono text-purple-400 bg-purple-950/50 px-2 py-0.5 rounded border border-purple-900">
                        Academic Teaching
                      </span>
                    )}
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-cyan-400 transition-colors">
                    {exp.role}
                  </h3>

                  <div className="flex items-center gap-2 text-slate-300 text-sm sm:text-base font-medium mt-1">
                    <Building2 className="w-4 h-4 text-cyan-400 shrink-0" />
                    <span>{exp.company}</span>
                  </div>
                </div>

                {/* Date & Location Badges */}
                <div className="flex flex-wrap lg:flex-col lg:items-end gap-2 text-xs font-mono text-slate-400">
                  <div className="flex items-center gap-1.5 bg-slate-950/80 px-3 py-1.5 rounded-lg border border-slate-800">
                    <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                    <span>{exp.period}</span>
                  </div>
                  <div className="flex items-center gap-1.5 bg-slate-950/80 px-3 py-1.5 rounded-lg border border-slate-800">
                    <MapPin className="w-3.5 h-3.5 text-rose-400" />
                    <span>{exp.location}</span>
                  </div>
                </div>
              </div>

              {/* Summary */}
              <p className="text-xs sm:text-sm text-slate-400 italic mb-5 pl-3 border-l-2 border-cyan-500/40">
                "{exp.summary}"
              </p>

              {/* Highlights Points */}
              <div className="space-y-2.5 mb-6">
                {exp.highlights.map((point, pIdx) => (
                  <div key={pIdx} className="flex items-start gap-2.5 text-slate-300 text-xs sm:text-sm leading-relaxed">
                    <span className="mt-1 p-0.5 rounded bg-cyan-500/10 text-cyan-400 shrink-0">
                      <ChevronRight className="w-3.5 h-3.5" />
                    </span>
                    <span>{point}</span>
                  </div>
                ))}
              </div>

              {/* Tools Tags */}
              <div className="pt-4 border-t border-slate-800/80 flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-mono text-slate-500 mr-1">Applied Skills:</span>
                {exp.tools.map((tool, tIdx) => (
                  <span
                    key={tIdx}
                    className="text-xs px-2.5 py-1 rounded-md bg-slate-950 text-slate-300 border border-slate-800 font-mono"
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
