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
      case "Activity": return <Activity className="w-5 h-5 text-[#012147]" />;
      case "Cpu": return <Cpu className="w-5 h-5 text-[#0D3B66]" />;
      case "Code": return <Code className="w-5 h-5 text-emerald-600" />;
      case "Layers": return <Layers className="w-5 h-5 text-[#B8860B]" />;
      default: return <Wrench className="w-5 h-5 text-[#012147]" />;
    }
  };

  return (
    <section id="skills" className="py-16 md:py-24 relative overflow-hidden bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-slate-300 text-[#012147] text-xs font-bold font-mono mb-3 shadow-2xs">
            <Wrench className="w-3.5 h-3.5" />
            <span>TECHNICAL PROFICIENCY</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#012147] tracking-tight">
            Keterampilan & Perangkat Rekayasa
          </h2>
          <p className="mt-3 text-slate-600 text-sm sm:text-base max-w-2xl">
            Software simulasi standar utilitas listrik global, hardware kontrol/otomasi, komputasi numerik, dan soft skills kepemimpinan.
          </p>
        </div>

        {/* Skill Category Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {skillCategories.map((category, idx) => (
            <div
              key={idx}
              className="rounded-2xl bg-white hover:bg-slate-50 border border-slate-200 p-6 sm:p-7 transition-all duration-300 shadow-md shadow-slate-100 flex flex-col justify-between hover:shadow-xl"
            >
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center shadow-2xs">
                    {getCategoryIcon(category.icon)}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-[#012147]">
                      {category.title}
                    </h3>
                    <p className="text-xs text-slate-500">
                      {category.description}
                    </p>
                  </div>
                </div>

                {/* Skills List Inside Category */}
                <div className="mt-5 space-y-3">
                  {category.skills.map((skill, sIdx) => (
                    <div
                      key={sIdx}
                      className="p-3 rounded-xl bg-slate-50 border border-slate-200 hover:border-[#F1B82D] transition-colors"
                    >
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-xs sm:text-sm font-bold text-slate-900">
                          {skill.name}
                        </span>
                        <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-white text-[#012147] border border-slate-200 shadow-2xs">
                          {skill.level}
                        </span>
                      </div>
                      
                      <div className="flex flex-wrap gap-1 mt-1">
                        {skill.tags.map((tag, tIdx) => (
                          <span
                            key={tIdx}
                            className="text-[10px] font-mono text-slate-600 bg-white px-2 py-0.5 rounded border border-slate-200"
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
        <div className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 shadow-md shadow-slate-100">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-md">
              <h3 className="text-lg font-bold text-[#012147] flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                <span>Soft Skills & Kemampuan Kolaboratif</span>
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                Diasah melalui kepemimpinan di Himpunan Mahasiswa (HMTE), kepanitiaan Ramadan, serta peran aktif sebagai Asisten Praktikum di UGM.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {softSkillsList.map((soft, sIdx) => (
                <span
                  key={sIdx}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-50 text-slate-800 text-xs font-semibold border border-slate-200 hover:border-[#F1B82D] transition-colors shadow-2xs"
                >
                  <Check className="w-3.5 h-3.5 text-[#012147]" />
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
