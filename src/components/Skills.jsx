import React from 'react';
import { skillCategories, softSkillsList } from '../data/portfolioData';
import { 
  Activity, 
  Cpu, 
  Code, 
  Layers, 
  CheckCircle2, 
  Wrench,
  Check
} from 'lucide-react';

export default function Skills() {
  const getCategoryIcon = (iconName) => {
    switch (iconName) {
      case "Activity": return <Activity className="w-5 h-5 text-[#F1B82D]" />;
      case "Cpu": return <Cpu className="w-5 h-5 text-blue-400" />;
      case "Code": return <Code className="w-5 h-5 text-emerald-400" />;
      case "Layers": return <Layers className="w-5 h-5 text-amber-300" />;
      default: return <Wrench className="w-5 h-5 text-[#F1B82D]" />;
    }
  };

  return (
    <section id="skills" className="py-16 md:py-24 relative overflow-hidden bg-[#040D1A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#012147] border border-[#F1B82D]/40 text-[#F1B82D] text-xs font-mono mb-3">
            <Wrench className="w-3.5 h-3.5" />
            <span>TECHNICAL PROFICIENCY</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Keterampilan & Perangkat Rekayasa
          </h2>
          <p className="mt-3 text-slate-300 text-sm sm:text-base max-w-2xl">
            Software simulasi standar utilitas listrik global, hardware kontrol/otomasi, komputasi numerik, dan soft skills kepemimpinan.
          </p>
        </div>

        {/* Skill Category Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {skillCategories.map((category, idx) => (
            <div
              key={idx}
              className="rounded-2xl bg-[#0A1B30]/90 hover:bg-[#0E2440] border border-[#183860] hover:border-[#F1B82D]/40 p-6 sm:p-7 transition-all duration-300 shadow-xl flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-[#040D1A] border border-[#183860] flex items-center justify-center">
                    {getCategoryIcon(category.icon)}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">
                      {category.title}
                    </h3>
                    <p className="text-xs text-slate-300">
                      {category.description}
                    </p>
                  </div>
                </div>

                {/* Skills List Inside Category */}
                <div className="mt-5 space-y-3">
                  {category.skills.map((skill, sIdx) => (
                    <div
                      key={sIdx}
                      className="p-3 rounded-xl bg-[#040D1A] border border-[#183860] hover:border-[#F1B82D]/30 transition-colors"
                    >
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-xs sm:text-sm font-bold text-white">
                          {skill.name}
                        </span>
                        <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-[#012147] text-[#F1B82D] border border-[#F1B82D]/30">
                          {skill.level}
                        </span>
                      </div>
                      
                      <div className="flex flex-wrap gap-1 mt-1">
                        {skill.tags.map((tag, tIdx) => (
                          <span
                            key={tIdx}
                            className="text-[10px] font-mono text-slate-300 bg-[#0A1B30] px-2 py-0.5 rounded border border-[#183860]"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Soft Skills Banner */}
        <div className="rounded-2xl bg-gradient-to-r from-[#012147] via-[#0A1B30] to-[#040D1A] border border-[#183860] p-6 sm:p-8 shadow-xl">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-md">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-[#F1B82D]" />
                <span>Soft Skills & Kemampuan Kolaboratif</span>
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 mt-1">
                Diasah melalui kepemimpinan di Himpunan Mahasiswa (HMTE), kepanitiaan Ramadan, serta peran aktif sebagai Asisten Praktikum di UGM.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {softSkillsList.map((soft, sIdx) => (
                <span
                  key={sIdx}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#040D1A] text-slate-200 text-xs font-semibold border border-[#183860] hover:border-[#F1B82D]/40 transition-colors"
                >
                  <Check className="w-3.5 h-3.5 text-[#F1B82D]" />
                  <span>{soft}</span>
                </span>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
