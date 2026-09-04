import React from 'react';
import { specializations } from '../data/portfolioData';
import { Network, ShieldAlert, Zap, Layers, CheckCircle2 } from 'lucide-react';

export default function Specialization() {
  const getIcon = (iconName) => {
    switch (iconName) {
      case "Network":
        return <Network className="w-6 h-6 text-[#012147]" />;
      case "ShieldAlert":
        return <ShieldAlert className="w-6 h-6 text-[#0D3B66]" />;
      case "Zap":
        return <Zap className="w-6 h-6 text-emerald-600" />;
      default:
        return <Layers className="w-6 h-6 text-[#012147]" />;
    }
  };

  return (
    <section id="specialization" className="py-16 md:py-24 relative overflow-hidden bg-white border-y border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 border border-slate-300 text-[#012147] text-xs font-bold font-mono mb-3">
            <span>CORE COMPETENCIES</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#012147] tracking-tight">
            Pilar Keahlian & Spesialisasi Rekayasa
          </h2>
          <p className="mt-3 text-slate-600 text-sm sm:text-base max-w-2xl">
            Kombinasi analisis aliran daya distribusi, proteksi gardu induk 150 kV, dan perencanaan sistem energi baru terbarukan.
          </p>
        </div>

        {/* 3 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {specializations.map((spec) => (
            <div
              key={spec.id}
              className="relative rounded-2xl bg-slate-50 hover:bg-white border border-slate-200 hover:border-[#F1B82D] p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 group hover:-translate-y-1 shadow-sm hover:shadow-xl overflow-hidden"
            >
              {/* Top Accent Line */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#F1B82D] to-transparent group-hover:via-[#E5A823] transition-all" />

              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 flex items-center justify-center group-hover:scale-110 transition-transform shadow-xs">
                    {getIcon(spec.icon)}
                  </div>
                  <span className="text-[11px] font-mono font-bold px-2.5 py-1 rounded-full bg-white text-[#012147] border border-slate-200">
                    {spec.badge}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-[#012147] mb-3 group-hover:text-[#0D3B66] transition-colors">
                  {spec.title}
                </h3>

                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-6">
                  {spec.description}
                </p>
              </div>

              {/* Technologies Tags */}
              <div className="pt-4 border-t border-slate-200">
                <p className="text-[11px] font-mono text-slate-500 font-bold uppercase tracking-wider mb-2.5">
                  Standar & Software:
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {spec.technologies.map((tech, idx) => (
                    <span
                      key={idx}
                      className="text-xs px-2.5 py-1 rounded-md bg-white text-slate-700 border border-slate-200 flex items-center gap-1 shadow-2xs font-medium"
                    >
                      <CheckCircle2 className="w-3 h-3 text-[#B8860B]" />
                      <span>{tech}</span>
                    </span>
                  ))}
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
