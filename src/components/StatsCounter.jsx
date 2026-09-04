import React from 'react';
import { quickStats } from '../data/portfolioData';
import { Award, Briefcase, Users, Cpu } from 'lucide-react';

export default function StatsCounter() {
  const getIcon = (index) => {
    switch (index) {
      case 0: return <Award className="w-5 h-5 text-[#B8860B]" />;
      case 1: return <Briefcase className="w-5 h-5 text-[#012147]" />;
      case 2: return <Users className="w-5 h-5 text-[#0D3B66]" />;
      case 3: return <Cpu className="w-5 h-5 text-emerald-600" />;
      default: return <Award className="w-5 h-5 text-[#B8860B]" />;
    }
  };

  return (
    <section className="relative z-20 -mt-6 mb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
          {quickStats.map((stat, idx) => (
            <div
              key={idx}
              className="p-5 sm:p-6 rounded-2xl bg-white hover:bg-slate-50 border border-slate-200/90 shadow-md shadow-slate-200/60 hover:shadow-lg transition-all duration-300 group hover:-translate-y-1"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="p-2.5 rounded-xl bg-slate-100 border border-slate-200 group-hover:scale-110 transition-transform">
                  {getIcon(idx)}
                </span>
                <span className="text-[10px] font-mono text-slate-500 font-bold uppercase tracking-wider">Highlight</span>
              </div>
              
              <div className="flex items-baseline gap-1">
                <span className="text-3xl sm:text-4xl font-extrabold text-[#012147] tracking-tight">
                  {stat.value}
                </span>
                <span className="text-sm sm:text-base font-bold text-[#B8860B]">
                  {stat.suffix}
                </span>
              </div>

              <h2 className="text-xs sm:text-sm font-bold text-slate-800 mt-1 line-clamp-1">
                {stat.label}
              </h2>
              <p className="text-[11px] text-slate-500 mt-0.5 line-clamp-1">
                {stat.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
