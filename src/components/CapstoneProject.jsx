import React, { useState } from 'react';
import { capstoneProject } from '../data/portfolioData';
import { 
  Sparkles, 
  CheckCircle2, 
  AlertTriangle, 
  TrendingDown, 
  TrendingUp, 
  ShieldCheck, 
  Zap,
  BookOpen
} from 'lucide-react';

export default function CapstoneProject() {
  const [activeSubTab, setActiveSubTab] = useState('comparison');

  return (
    <section id="capstone" className="py-16 md:py-24 relative overflow-hidden bg-[#040D1A] border-y border-[#183860]">
      {/* Background glow accents */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-[#012147]/50 blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#F1B82D]/10 blur-[130px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#012147] border border-[#F1B82D]/40 text-[#F1B82D] text-xs font-mono mb-4 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-[#F1B82D]" />
            <span>FEATURED CAPSTONE RESEARCH • SKRIPSI UGM</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight max-w-4xl leading-tight">
            {capstoneProject.title}
          </h2>

          <p className="mt-4 text-slate-300 text-sm sm:text-base max-w-3xl leading-relaxed">
            {capstoneProject.summary}
          </p>

          {/* Research Tags */}
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            {capstoneProject.focus.split(' • ').map((tag, idx) => (
              <span 
                key={idx}
                className="text-[11px] font-mono text-[#F1B82D] bg-[#0A1B30] px-3 py-1 rounded-full border border-[#183860]"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>

        {/* Metric Highlights Banner (Quantitative Impact) */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {capstoneProject.resultsComparison.map((res, idx) => (
            <div 
              key={idx}
              className="p-5 rounded-2xl bg-[#0A1B30] border border-[#183860] shadow-xl flex flex-col justify-between hover:border-[#F1B82D]/50 transition-all group"
            >
              <div>
                <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block mb-1">
                  {res.parameter}
                </span>
                <div className="flex items-center gap-1.5 my-1">
                  {idx === 0 || idx === 2 ? (
                    <TrendingDown className="w-5 h-5 text-emerald-400 shrink-0" />
                  ) : (
                    <TrendingUp className="w-5 h-5 text-[#F1B82D] shrink-0" />
                  )}
                  <span className="text-xl sm:text-2xl font-black text-white tracking-tight">
                    {res.change}
                  </span>
                </div>
              </div>

              <div className="mt-3 pt-3 border-t border-[#183860]">
                <p className="text-[11px] text-slate-300 font-mono flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span className="line-clamp-1">{res.status}</span>
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Interactive View Container */}
        <div className="rounded-3xl bg-[#0A1B30] border border-[#183860] shadow-2xl p-6 sm:p-8 lg:p-10">
          
          {/* Sub Tabs Switcher */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#183860] mb-8">
            <div className="flex items-center gap-2 p-1.5 rounded-xl bg-[#040D1A] border border-[#183860]">
              <button
                onClick={() => setActiveSubTab('comparison')}
                className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-bold transition-all ${
                  activeSubTab === 'comparison'
                    ? 'bg-gradient-to-r from-[#F1B82D] to-[#E5A823] text-[#040D1A] shadow-md'
                    : 'text-slate-300 hover:text-white hover:bg-[#0E2440]'
                }`}
              >
                Hasil & Perbandingan
              </button>

              <button
                onClick={() => setActiveSubTab('methodology')}
                className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-bold transition-all ${
                  activeSubTab === 'methodology'
                    ? 'bg-gradient-to-r from-[#F1B82D] to-[#E5A823] text-[#040D1A] shadow-md'
                    : 'text-slate-300 hover:text-white hover:bg-[#0E2440]'
                }`}
              >
                Metodologi 2-Stage PSO
              </button>

              <button
                onClick={() => setActiveSubTab('contingency')}
                className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-bold transition-all ${
                  activeSubTab === 'contingency'
                    ? 'bg-gradient-to-r from-[#F1B82D] to-[#E5A823] text-[#040D1A] shadow-md'
                    : 'text-slate-300 hover:text-white hover:bg-[#0E2440]'
                }`}
              >
                Uji Kontingensi N-1
              </button>

              <button
                onClick={() => setActiveSubTab('existing')}
                className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-bold transition-all ${
                  activeSubTab === 'existing'
                    ? 'bg-gradient-to-r from-[#F1B82D] to-[#E5A823] text-[#040D1A] shadow-md'
                    : 'text-slate-300 hover:text-white hover:bg-[#0E2440]'
                }`}
              >
                Masalah Eksisting
              </button>
            </div>

            {/* Tools Used Pill */}
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="text-[11px] font-mono text-slate-400 mr-1">Modeling Tools:</span>
              {capstoneProject.toolsUsed.map((tool, tIdx) => (
                <span 
                  key={tIdx} 
                  className="text-xs font-mono px-2.5 py-1 rounded bg-[#040D1A] text-[#F1B82D] border border-[#183860]"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>

          {/* TAB 1: Hasil & Perbandingan */}
          {activeSubTab === 'comparison' && (
            <div className="space-y-6 animate-in fade-in duration-300">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm border-collapse">
                  <thead>
                    <tr className="border-b border-[#183860] text-xs font-mono text-slate-400 bg-[#040D1A]/80">
                      <th className="py-3 px-4 font-semibold">Parameter Rekayasa</th>
                      <th className="py-3 px-4 font-semibold text-[#D92525]">Kondisi Eksisting</th>
                      <th className="py-3 px-4 font-semibold text-[#F1B82D]">Hasil Optimasi PSO</th>
                      <th className="py-3 px-4 font-semibold text-emerald-400">Persentase & Dampak</th>
                      <th className="py-3 px-4 font-semibold">Kesesuaian Standar</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#183860]">
                    {capstoneProject.resultsComparison.map((row, idx) => (
                      <tr key={idx} className="hover:bg-[#0E2440] transition-colors">
                        <td className="py-4 px-4 font-bold text-white">
                          {row.parameter}
                        </td>
                        <td className="py-4 px-4 text-slate-300 font-mono">
                          {row.before}
                        </td>
                        <td className="py-4 px-4 text-[#F1B82D] font-mono font-semibold">
                          {row.after}
                        </td>
                        <td className="py-4 px-4 font-bold text-emerald-400 font-mono">
                          {row.change}
                        </td>
                        <td className="py-4 px-4 text-xs text-slate-300">
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 font-medium">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                            {row.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="p-4 rounded-xl bg-[#012147]/60 border border-[#F1B82D]/30 flex items-start gap-3 mt-4 text-xs sm:text-sm text-slate-200">
                <Zap className="w-5 h-5 text-[#F1B82D] shrink-0 mt-0.5" />
                <p>
                  <strong>Kesimpulan Teknis:</strong> Konfigurasi dengan acuan <strong>SRN16 sebagai pangkal penyulang baru (Skenario 2)</strong> menghasilkan nilai fitness tertinggi <strong>0.9235</strong> serta penurunan rugi daya sistem sebesar <strong>29.69%</strong>, menjamin profil tegangan selalu berada di atas batas regulasi <strong>SPLN T6.001:2013 (≥ 0.90 pu)</strong>.
                </p>
              </div>
            </div>
          )}

          {/* TAB 2: Metodologi 2-Stage PSO */}
          {activeSubTab === 'methodology' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in fade-in duration-300">
              {capstoneProject.optimizationStages.map((stage, sIdx) => (
                <div 
                  key={sIdx}
                  className="p-6 rounded-2xl bg-[#040D1A] border border-[#183860] flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-mono font-bold px-2.5 py-1 rounded bg-[#012147] text-[#F1B82D] border border-[#F1B82D]/30">
                        {sIdx === 0 ? "STAGE 1" : "STAGE 2"}
                      </span>
                      <span className="text-xs font-mono text-slate-400">
                        {stage.method}
                      </span>
                    </div>

                    <h4 className="text-lg font-bold text-white mb-2">
                      {stage.stage}
                    </h4>

                    <p className="text-xs sm:text-sm text-slate-300 mb-4 leading-relaxed">
                      {stage.description}
                    </p>

                    <div className="space-y-2 pt-3 border-t border-[#183860]">
                      {stage.details.map((detail, dIdx) => (
                        <div key={dIdx} className="flex items-start gap-2 text-xs text-slate-300">
                          <CheckCircle2 className="w-4 h-4 text-[#F1B82D] shrink-0 mt-0.5" />
                          <span>{detail}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* TAB 3: Uji Kontingensi N-1 */}
          {activeSubTab === 'contingency' && (
            <div className="space-y-6 animate-in fade-in duration-300">
              <p className="text-xs sm:text-sm text-slate-300">
                Pengujian kontingensi transformator yang disertai manuver sakelar otomatis (buka-tutup NO/NC) guna menjamin keandalan suplai beban saat transformator gardu induk mengalami gangguan:
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {capstoneProject.contingencyResults.map((con, cIdx) => (
                  <div key={cIdx} className="p-5 rounded-2xl bg-[#040D1A] border border-[#183860] flex flex-col justify-between">
                    <div>
                      <h4 className="text-sm font-bold text-white mb-3 flex items-center gap-1.5">
                        <ShieldCheck className="w-4 h-4 text-[#F1B82D]" />
                        <span>{con.scenario}</span>
                      </h4>

                      <div className="space-y-2 text-xs font-mono">
                        <div className="flex justify-between py-1 border-b border-[#183860]">
                          <span className="text-slate-400">Beban Selamat:</span>
                          <span className="text-emerald-400 font-bold">{con.survivedLoad}</span>
                        </div>
                        <div className="flex justify-between py-1 border-b border-[#183860]">
                          <span className="text-slate-400">Beban Padam:</span>
                          <span className="text-[#D92525] font-semibold">{con.shedLoad}</span>
                        </div>
                        <div className="flex justify-between py-1 border-b border-[#183860]">
                          <span className="text-slate-400">Energy Supplied (ES):</span>
                          <span className="text-blue-300 font-semibold">{con.energySupplied}</span>
                        </div>
                        <div className="flex justify-between py-1 border-b border-[#183860]">
                          <span className="text-slate-400">Energy Not Supplied (ENS):</span>
                          <span className="text-slate-300">{con.ens}</span>
                        </div>
                        <div className="flex justify-between py-1">
                          <span className="text-slate-400">EENS Tahunan:</span>
                          <span className="text-[#F1B82D] font-bold">{con.eens}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: Masalah Eksisting */}
          {activeSubTab === 'existing' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 animate-in fade-in duration-300">
              {capstoneProject.existingProblems.map((prob, pIdx) => (
                <div key={pIdx} className="p-5 rounded-2xl bg-[#040D1A] border border-[#D92525]/30 flex items-start gap-4">
                  <div className="p-2.5 rounded-xl bg-[#D92525]/10 text-[#D92525] shrink-0 border border-[#D92525]/20">
                    <AlertTriangle className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-base font-bold text-[#D92525] font-mono block">
                      {prob.metric}
                    </span>
                    <h5 className="text-sm font-semibold text-white mt-0.5">
                      {prob.label}
                    </h5>
                    <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                      {prob.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}

        </div>

      </div>
    </section>
  );
}
