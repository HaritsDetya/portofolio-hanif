import React, { useState } from 'react';
import { capstoneProject } from '../data/portfolioData';
import { 
  Sparkles, 
  Activity, 
  CheckCircle2, 
  AlertTriangle, 
  ArrowRight, 
  TrendingDown, 
  TrendingUp, 
  ShieldCheck, 
  Cpu, 
  Layers, 
  Sliders,
  Zap
} from 'lucide-react';

export default function CapstoneProject() {
  const [activeSubTab, setActiveSubTab] = useState('comparison');

  return (
    <section id="capstone" className="py-16 md:py-24 relative overflow-hidden bg-slate-900/40 border-y border-slate-800/80">
      {/* Background glow accents */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-cyan-500/10 blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-600/10 blur-[130px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono mb-4 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>FEATURED CAPSTONE RESEARCH • SKRIPSI UGM</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight max-w-4xl leading-tight">
            {capstoneProject.title}
          </h2>

          <p className="mt-4 text-slate-400 text-sm sm:text-base max-w-3xl leading-relaxed">
            {capstoneProject.summary}
          </p>

          {/* Research Tags */}
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            {capstoneProject.focus.split(' • ').map((tag, idx) => (
              <span 
                key={idx}
                className="text-[11px] font-mono text-cyan-300 bg-slate-950/80 px-3 py-1 rounded-full border border-cyan-900/70"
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
              className="p-5 rounded-2xl bg-slate-950/90 border border-slate-800 shadow-xl flex flex-col justify-between hover:border-cyan-500/40 transition-all group"
            >
              <div>
                <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block mb-1">
                  {res.parameter}
                </span>
                <div className="flex items-center gap-1.5 my-1">
                  {idx === 0 || idx === 2 ? (
                    <TrendingDown className="w-5 h-5 text-emerald-400 shrink-0" />
                  ) : (
                    <TrendingUp className="w-5 h-5 text-cyan-400 shrink-0" />
                  )}
                  <span className="text-xl sm:text-2xl font-black text-white tracking-tight">
                    {res.change}
                  </span>
                </div>
              </div>

              <div className="mt-3 pt-3 border-t border-slate-800/80">
                <p className="text-[11px] text-slate-400 font-mono flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span className="line-clamp-1">{res.status}</span>
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Interactive View Container */}
        <div className="rounded-3xl bg-slate-950/90 border border-slate-800 shadow-2xl p-6 sm:p-8 lg:p-10">
          
          {/* Sub Tabs Switcher */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-800 mb-8">
            <div className="flex items-center gap-2 p-1.5 rounded-xl bg-slate-900 border border-slate-800">
              <button
                onClick={() => setActiveSubTab('comparison')}
                className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all ${
                  activeSubTab === 'comparison'
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 shadow-md'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                Hasil & Perbandingan
              </button>

              <button
                onClick={() => setActiveSubTab('methodology')}
                className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all ${
                  activeSubTab === 'methodology'
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 shadow-md'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                Metodologi 2-Stage PSO
              </button>

              <button
                onClick={() => setActiveSubTab('contingency')}
                className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all ${
                  activeSubTab === 'contingency'
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 shadow-md'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                Uji Kontingensi N-1
              </button>

              <button
                onClick={() => setActiveSubTab('existing')}
                className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all ${
                  activeSubTab === 'existing'
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 shadow-md'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                Masalah Eksisting
              </button>
            </div>

            {/* Tools Used Pill */}
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="text-[11px] font-mono text-slate-500 mr-1">Modeling Tools:</span>
              {capstoneProject.toolsUsed.map((tool, tIdx) => (
                <span 
                  key={tIdx} 
                  className="text-xs font-mono px-2.5 py-1 rounded bg-slate-900 text-cyan-400 border border-slate-800"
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
                    <tr className="border-b border-slate-800 text-xs font-mono text-slate-400 bg-slate-900/60">
                      <th className="py-3 px-4 font-semibold">Parameter Rekayasa</th>
                      <th className="py-3 px-4 font-semibold text-rose-400">Kondisi Eksisting</th>
                      <th className="py-3 px-4 font-semibold text-cyan-400">Hasil Optimasi PSO</th>
                      <th className="py-3 px-4 font-semibold text-emerald-400">Persentase & Dampak</th>
                      <th className="py-3 px-4 font-semibold">Kesesuaian Standar</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/80">
                    {capstoneProject.resultsComparison.map((row, idx) => (
                      <tr key={idx} className="hover:bg-slate-900/40 transition-colors">
                        <td className="py-4 px-4 font-bold text-white">
                          {row.parameter}
                        </td>
                        <td className="py-4 px-4 text-slate-300 font-mono">
                          {row.before}
                        </td>
                        <td className="py-4 px-4 text-cyan-300 font-mono font-semibold">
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

              <div className="p-4 rounded-xl bg-cyan-950/30 border border-cyan-800/40 flex items-start gap-3 mt-4 text-xs sm:text-sm text-cyan-200">
                <Zap className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                <p>
                  <strong>Kesimpulan Teknis:</strong> Konfigurasi dengan acuan <strong>SRN16 sebagai pangkal penyulang baru (Skenario 2)</strong> menghasilkan nilai fitness tertinggi <strong>0.9235</strong> serta penurunan rugi daya sistem sebesar <strong>29.69%</strong>, menjamin tegangan selalu berada di atas batas regulasi SPLN T6.001:2013 (≥ 0.90 pu).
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
                  className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-mono font-bold px-2.5 py-1 rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
                        {sIdx === 0 ? "STAGE 1" : "STAGE 2"}
                      </span>
                      <span className="text-xs font-mono text-slate-400">
                        {stage.method}
                      </span>
                    </div>

                    <h4 className="text-lg font-bold text-white mb-2">
                      {stage.stage}
                    </h4>

                    <p className="text-xs sm:text-sm text-slate-400 mb-4 leading-relaxed">
                      {stage.description}
                    </p>

                    <div className="space-y-2 pt-3 border-t border-slate-800">
                      {stage.details.map((detail, dIdx) => (
                        <div key={dIdx} className="flex items-start gap-2 text-xs text-slate-300">
                          <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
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
                Pengujian kontingensi transformator yang disertai buka-tutup sakelar otomatis (manuver) dilakukan untuk menguji ketahanan pasokan listrik saat salah satu transformator gardu induk mengalami gangguan:
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {capstoneProject.contingencyResults.map((con, cIdx) => (
                  <div key={cIdx} className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 flex flex-col justify-between">
                    <div>
                      <h4 className="text-sm font-bold text-white mb-3 flex items-center gap-1.5">
                        <ShieldCheck className="w-4 h-4 text-cyan-400" />
                        <span>{con.scenario}</span>
                      </h4>

                      <div className="space-y-2 text-xs font-mono">
                        <div className="flex justify-between py-1 border-b border-slate-800">
                          <span className="text-slate-400">Beban Selamat:</span>
                          <span className="text-emerald-400 font-bold">{con.survivedLoad}</span>
                        </div>
                        <div className="flex justify-between py-1 border-b border-slate-800">
                          <span className="text-slate-400">Beban Padam:</span>
                          <span className="text-rose-400">{con.shedLoad}</span>
                        </div>
                        <div className="flex justify-between py-1 border-b border-slate-800">
                          <span className="text-slate-400">Energy Supplied (ES):</span>
                          <span className="text-cyan-300 font-semibold">{con.energySupplied}</span>
                        </div>
                        <div className="flex justify-between py-1 border-b border-slate-800">
                          <span className="text-slate-400">Energy Not Supplied (ENS):</span>
                          <span className="text-slate-300">{con.ens}</span>
                        </div>
                        <div className="flex justify-between py-1">
                          <span className="text-slate-400">EENS Tahunan:</span>
                          <span className="text-amber-300 font-bold">{con.eens}</span>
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
                <div key={pIdx} className="p-5 rounded-2xl bg-slate-900/80 border border-rose-950/50 flex items-start gap-4">
                  <div className="p-2.5 rounded-xl bg-rose-500/10 text-rose-400 shrink-0">
                    <AlertTriangle className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-base font-bold text-rose-300 font-mono block">
                      {prob.metric}
                    </span>
                    <h5 className="text-sm font-semibold text-white mt-0.5">
                      {prob.label}
                    </h5>
                    <p className="text-xs text-slate-400 mt-1 leading-relaxed">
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
