import React from 'react';
import { specializations, personalInfo } from '../data/portfolioData';
import { Network, ShieldAlert, Zap, Layers, CheckCircle2 } from 'lucide-react';

export default function Specialization() {
  const getIcon = (iconName) => {
    switch (iconName) {
      case "Network":
        return <Network className="w-6 h-6 text-cyan-400" />;
      case "ShieldAlert":
        return <ShieldAlert className="w-6 h-6 text-amber-400" />;
      case "Zap":
        return <Zap className="w-6 h-6 text-emerald-400" />;
      default:
        return <Layers className="w-6 h-6 text-blue-400" />;
    }
  };

  return (
    <section id="specialization" className="py-16 md:py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono mb-3">
            <span>CORE COMPETENCIES</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Pilar Keahlian & Spesialisasi Rekayasa
          </h2>
          <p className="mt-3 text-slate-400 text-sm sm:text-base max-w-2xl">
            Kombinasi kemampuan teoritis, simulasi sistem tenaga tingkat lanjut, serta pengalaman praktis pemeliharaan peralatan gardu induk di lapangan.
          </p>
        </div>

        {/* 3 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {specializations.map((spec) => (
            <div
              key={spec.id}
              className="relative rounded-2xl bg-slate-900/80 hover:bg-slate-900 border border-slate-800 hover:border-slate-700 p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 group hover:-translate-y-1 shadow-xl overflow-hidden"
            >
              {/* Subtle top border highlight */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent group-hover:via-cyan-400 transition-all" />

              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-xl bg-slate-950/90 border border-slate-800/80 flex items-center justify-center group-hover:scale-110 transition-transform">
                    {getIcon(spec.icon)}
                  </div>
                  <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-slate-950 text-slate-300 border border-slate-800">
                    {spec.badge}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors">
                  {spec.title}
                </h3>

                <p className="text-slate-400 text-xs sm:text-sm leading-relaxed mb-6">
                  {spec.description}
                </p>
              </div>

              {/* Technologies Tags */}
              <div className="pt-4 border-t border-slate-800/80">
                <p className="text-[11px] font-mono text-slate-500 uppercase tracking-wider mb-2.5">
                  Standar & Software:
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {spec.technologies.map((tech, idx) => (
                    <span
                      key={idx}
                      className="text-xs px-2.5 py-1 rounded-md bg-slate-950/80 text-slate-300 border border-slate-800 flex items-center gap-1"
                    >
                      <CheckCircle2 className="w-3 h-3 text-cyan-400" />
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
