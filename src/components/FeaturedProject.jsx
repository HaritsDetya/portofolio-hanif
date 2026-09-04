import React from 'react';
import { featuredProjects } from '../data/portfolioData';
import { 
  Sun, 
  MapPin, 
  Calendar, 
  Building2, 
  CheckCircle2, 
  FileText, 
  Compass, 
  Zap, 
  Layers,
  ArrowUpRight
} from 'lucide-react';

export default function FeaturedProject() {
  const project = featuredProjects[0];
  if (!project) return null;

  return (
    <section id="featured-project" className="py-16 sm:py-20 bg-gradient-to-b from-white via-slate-50 to-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F1B82D]/15 border border-[#F1B82D]/40 text-[#B8860B] text-xs font-bold tracking-wide uppercase mb-3.5 shadow-sm">
            <Zap className="w-3.5 h-3.5 fill-[#F1B82D] text-[#B8860B]" />
            Proyek Industri Terkini (Aug - Nov 2026)
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#012147] tracking-tight">
            Proyek Rekayasa Unggulan
          </h2>
          <p className="mt-3 text-slate-600 text-sm sm:text-base">
            Keterlibatan teknis profesional dalam studi kelayakan kelistrikan dan simulasi performa energi terbarukan skala nasional.
          </p>
        </div>

        {/* Featured Project Card */}
        <div className="bg-white rounded-2xl border-2 border-[#012147]/15 shadow-xl shadow-slate-200/50 overflow-hidden relative group">
          {/* Top Decorative Border */}
          <div className="h-2 w-full bg-gradient-to-r from-[#012147] via-[#F1B82D] to-[#012147]" />

          <div className="p-6 sm:p-8 lg:p-10">
            
            {/* Header / Meta */}
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 pb-6 border-b border-slate-200">
              <div>
                <div className="flex flex-wrap items-center gap-2.5 mb-2">
                  <span className="px-3 py-1 rounded-full bg-[#012147] text-white text-xs font-semibold">
                    {project.role}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-900 border border-amber-300/60 text-xs font-semibold">
                    {project.statusBadge}
                  </span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-[#012147] tracking-tight">
                  {project.title}
                </h3>
                <p className="text-slate-500 font-medium text-sm sm:text-base mt-1">
                  {project.subtitle}
                </p>
              </div>

              {/* Client & Vendor Badge */}
              <div className="flex flex-col sm:flex-row lg:flex-col items-start lg:items-end gap-2 text-xs text-slate-600 bg-slate-50 lg:bg-transparent p-3.5 lg:p-0 rounded-xl border lg:border-none border-slate-200">
                <div className="flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-[#012147]" />
                  <span><strong>Pemilik Proyek:</strong> {project.client}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Compass className="w-4 h-4 text-[#B8860B]" />
                  <span><strong>Konsultan:</strong> {project.vendor}</span>
                </div>
                <div className="flex items-center gap-2 text-slate-500 font-mono">
                  <Calendar className="w-4 h-4 text-slate-400" />
                  <span>{project.period}</span>
                </div>
              </div>
            </div>

            {/* Metrics Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 sm:gap-4 my-8">
              {project.metrics.map((m, idx) => (
                <div 
                  key={idx} 
                  className="bg-slate-50 hover:bg-[#012147]/5 p-4 rounded-xl border border-slate-200/80 transition-all duration-200"
                >
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    {m.label}
                  </p>
                  <p className="text-xl sm:text-2xl font-extrabold text-[#012147] mt-1">
                    {m.value}
                  </p>
                  <p className="text-[11px] text-slate-500 mt-0.5 truncate">
                    {m.desc}
                  </p>
                </div>
              ))}
            </div>

            {/* Summary & Responsibilities */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Left Column: Scope & Tools */}
              <div className="lg:col-span-5 space-y-5">
                <div className="bg-slate-50 p-5 rounded-xl border border-slate-200/90">
                  <h4 className="text-sm font-bold text-[#012147] uppercase tracking-wider flex items-center gap-2 mb-2.5">
                    <FileText className="w-4 h-4 text-[#F1B82D]" />
                    Ringkasan Proyek
                  </h4>
                  <p className="text-slate-700 text-sm leading-relaxed">
                    {project.summary}
                  </p>
                </div>

                {/* Software & Methodologies */}
                <div>
                  <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2.5 flex items-center gap-2">
                    <Layers className="w-3.5 h-3.5 text-[#012147]" />
                    Software & Lingkup Rekayasa
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {project.tools.map((tool, i) => (
                      <span 
                        key={i}
                        className="px-3 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-300 text-[#012147] shadow-sm"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column: Key Engineering Deliverables */}
              <div className="lg:col-span-7">
                <h4 className="text-sm font-bold text-[#012147] uppercase tracking-wider flex items-center gap-2 mb-4">
                  <Sun className="w-4 h-4 text-[#F1B82D]" />
                  Tanggung Jawab & Kontribusi Teknis Utama
                </h4>

                <div className="space-y-3.5">
                  {project.keyPoints.map((point, idx) => (
                    <div 
                      key={idx}
                      className="flex items-start gap-3 p-3.5 rounded-xl bg-white border border-slate-200/80 shadow-sm hover:border-[#012147]/30 transition-colors"
                    >
                      <div className="w-6 h-6 rounded-full bg-[#012147]/10 text-[#012147] flex-shrink-0 flex items-center justify-center font-bold text-xs mt-0.5">
                        {idx + 1}
                      </div>
                      <p className="text-slate-700 text-xs sm:text-sm leading-relaxed">
                        {point}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
