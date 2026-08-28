import React from 'react';
import { quickStats } from '../data/portfolioData';
import { Award, Briefcase, Users, Cpu } from 'lucide-react';

export default function StatsCounter() {
  const getIcon = (index) => {
    switch (index) {
      case 0: return <Award className="w-5 h-5 text-amber-400" />;
      case 1: return <Briefcase className="w-5 h-5 text-cyan-400" />;
      case 2: return <Users className="w-5 h-5 text-indigo-400" />;
      case 3: return <Cpu className="w-5 h-5 text-emerald-400" />;
      default: return <Award className="w-5 h-5 text-cyan-400" />;
    }
  };

  return (
    <section className="relative z-20 -mt-6 mb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
          {quickStats.map((stat, idx) => (
            <div
              key={idx}
              className="p-5 sm:p-6 rounded-2xl bg-slate-900/90 hover:bg-slate-900 border border-slate-800 hover:border-slate-700 backdrop-blur-md shadow-xl transition-all duration-300 group hover:-translate-y-1"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800/80 group-hover:scale-110 transition-transform">
                  {getIcon(idx)}
                </span>
                <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider">Highlight</span>
              </div>
              
              <div className="flex items-baseline gap-1">
                <span className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                  {stat.value}
                </span>
                <span className="text-sm sm:text-base font-semibold text-cyan-400">
                  {stat.suffix}
                </span>
              </div>

              <h2 className="text-xs sm:text-sm font-semibold text-slate-200 mt-1 line-clamp-1">
                {stat.label}
              </h2>
              <p className="text-[11px] text-slate-400 mt-1 line-clamp-1">
                {stat.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
