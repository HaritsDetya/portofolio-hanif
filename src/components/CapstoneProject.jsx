import React, { useState } from 'react';
import { capstoneProject } from '../data/portfolioData';
import { 
  Sparkles, 
  CheckCircle2, 
  AlertTriangle, 
  TrendingDown, 
  TrendingUp, 
  ShieldCheck, 
  Zap
} from 'lucide-react';

export default function CapstoneProject() {
  const [activeSubTab, setActiveSubTab] = useState('comparison');

  return (
    <section id="capstone" className="py-16 md:py-24 relative overflow-hidden bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#F1B82D] text-[#012147] text-xs font-bold font-mono mb-4 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-[#B8860B]" />
            <span>FEATURED CAPSTONE RESEARCH • SKRIPSI UGM</span>
          </div>

          <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-[#012147] tracking-tight max-w-4xl leading-snug">
            {capstoneProject.title}
          </h2>

          <p className="mt-3 text-slate-600 text-sm sm:text-base max-w-3xl leading-relaxed">
            {capstoneProject.summary}
          </p>

          {/* Research Tags */}
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            {capstoneProject.focus.split(' • ').map((tag, idx) => (
              <span 
                key={idx}
                className="text-[11px] font-mono text-[#012147] bg-white px-3 py-1 rounded-full border border-slate-200 font-semibold shadow-2xs"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>

        {/* Metric Highlights Banner (Quantitative Impact - 4 Cards) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {capstoneProject.resultsComparison.map((res, idx) => (
            <div 
              key={idx}
              className="p-5 rounded-2xl bg-white border border-slate-200 shadow-md shadow-slate-100 flex flex-col justify-between hover:border-[#012147]/40 hover:shadow-lg transition-all group"
            >
              <div>
                <span className="text-[11px] font-mono text-slate-500 font-bold uppercase tracking-wider block mb-1.5">
                  {res.metric}
                </span>
                <div className="flex items-center gap-1.5 my-1">
                  {idx === 0 || idx === 2 ? (
                    <TrendingDown className="w-5 h-5 text-emerald-600 shrink-0" />
                  ) : (
                    <TrendingUp className="w-5 h-5 text-[#B8860B] shrink-0" />
                  )}
                  <span className="text-xl sm:text-2xl font-extrabold text-[#012147] tracking-tight">
                    {res.improvement}
                  </span>
                </div>
                <div className="text-xs text-slate-600 mt-2 space-y-0.5">
                  <div className="flex justify-between text-[11px]">
                    <span className="text-slate-400">Sebelum:</span>
                    <span className="font-semibold text-slate-700">{res.before}</span>
                  </div>
                  <div className="flex justify-between text-[11px]">
                    <span className="text-slate-400">Sesudah:</span>
                    <span className="font-bold text-[#012147]">{res.after}</span>
                  </div>
                </div>
              </div>

              <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between">
                <span className="text-[10px] text-slate-500 font-mono truncate max-w-[170px]">{res.standard}</span>
                <span className="text-[10px] font-bold font-mono px-1.5 py-0.5 bg-emerald-100 text-emerald-800 rounded">
                  {res.status}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Interactive View Container */}
        <div className="rounded-3xl bg-white border border-slate-200 shadow-xl p-6 sm:p-8 lg:p-10">
          
          {/* Sub Tabs Switcher */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-200 mb-8">
            <div className="flex items-center gap-2 p-1.5 rounded-xl bg-slate-100 border border-slate-200">
              <button
                onClick={() => setActiveSubTab('comparison')}
                className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-bold transition-all ${
                  activeSubTab === 'comparison'
                    ? 'bg-gradient-to-r from-[#F1B82D] to-[#E5A823] text-[#012147] shadow-sm'
                    : 'text-slate-600 hover:text-[#012147] hover:bg-white'
                }`}
              >
                Hasil & Perbandingan
              </button>

              <button
                onClick={() => setActiveSubTab('methodology')}
                className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-bold transition-all ${
                  activeSubTab === 'methodology'
                    ? 'bg-gradient-to-r from-[#F1B82D] to-[#E5A823] text-[#012147] shadow-sm'
                    : 'text-slate-600 hover:text-[#012147] hover:bg-white'
                }`}
              >
                Metodologi 2-Stage PSO
              </button>

              <button
                onClick={() => setActiveSubTab('contingency')}
                className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-bold transition-all ${
                  activeSubTab === 'contingency'
                    ? 'bg-gradient-to-r from-[#F1B82D] to-[#E5A823] text-[#012147] shadow-sm'
                    : 'text-slate-600 hover:text-[#012147] hover:bg-white'
                }`}
              >
                Uji Kontingensi N-1
              </button>

              <button
                onClick={() => setActiveSubTab('existing')}
                className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-bold transition-all ${
                  activeSubTab === 'existing'
                    ? 'bg-gradient-to-r from-[#F1B82D] to-[#E5A823] text-[#012147] shadow-sm'
                    : 'text-slate-600 hover:text-[#012147] hover:bg-white'
                }`}
              >
                Masalah Eksisting
              </button>
            </div>

            {/* Tools Used Pill */}
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="text-[11px] font-mono text-slate-500 font-bold mr-1">Modeling Tools:</span>
              {capstoneProject.toolsUsed.map((tool, tIdx) => (
                <span 
                  key={tIdx} 
                  className="text-xs font-mono font-bold px-2.5 py-1 rounded bg-slate-100 text-[#012147] border border-slate-200"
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
                    <tr className="border-b border-slate-200 text-xs font-mono text-slate-600 bg-slate-50">
                      <th className="py-3 px-4 font-bold text-[#012147]">Parameter Rekayasa</th>
                      <th className="py-3 px-4 font-bold text-[#D92525]">Kondisi Eksisting</th>
                      <th className="py-3 px-4 font-bold text-[#012147]">Hasil Optimasi PSO</th>
                      <th className="py-3 px-4 font-bold text-emerald-700">Persentase & Dampak</th>
                      <th className="py-3 px-4 font-bold text-slate-700">Kesesuaian Standar</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {capstoneProject.resultsComparison.map((row, idx) => (
                      <tr key={idx} className="hover:bg-slate-50/80 transition-colors">
                        <td className="py-4 px-4 font-bold text-[#012147]">
                          {row.parameter}
                        </td>
                        <td className="py-4 px-4 text-slate-700 font-mono">
                          {row.before}
                        </td>
                        <td className="py-4 px-4 text-[#012147] font-mono font-bold">
                          {row.after}
                        </td>
                        <td className="py-4 px-4 font-bold text-emerald-600 font-mono">
                          {row.change}
                        </td>
                        <td className="py-4 px-4 text-xs">
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200 font-bold">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                            {row.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="p-4 rounded-xl bg-blue-50 border border-blue-200 flex items-start gap-3 mt-4 text-xs sm:text-sm text-[#012147]">
                <Zap className="w-5 h-5 text-[#B8860B] shrink-0 mt-0.5" />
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
                  className="p-6 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col justify-between shadow-2xs"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-mono font-bold px-2.5 py-1 rounded bg-[#012147] text-[#F1B82D]">
                        {sIdx === 0 ? "STAGE 1" : "STAGE 2"}
                      </span>
                      <span className="text-xs font-mono font-semibold text-slate-500">
                        {stage.method}
                      </span>
                    </div>

                    <h4 className="text-lg font-bold text-[#012147] mb-2">
                      {stage.stage}
                    </h4>

                    <p className="text-xs sm:text-sm text-slate-600 mb-4 leading-relaxed">
                      {stage.description}
                    </p>

                    <div className="space-y-2 pt-3 border-t border-slate-200">
                      {stage.details.map((detail, dIdx) => (
                        <div key={dIdx} className="flex items-start gap-2 text-xs text-slate-700">
                          <CheckCircle2 className="w-4 h-4 text-[#012147] shrink-0 mt-0.5" />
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
              <p className="text-xs sm:text-sm text-slate-700">
                Pengujian kontingensi transformator yang disertai manuver sakelar otomatis (buka-tutup NO/NC) guna menjamin keandalan suplai beban saat transformator gardu induk mengalami gangguan:
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {capstoneProject.contingencyResults.map((con, cIdx) => (
                  <div key={cIdx} className="p-5 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col justify-between shadow-2xs">
                    <div>
                      <h4 className="text-sm font-bold text-[#012147] mb-3 flex items-center gap-1.5">
                        <ShieldCheck className="w-4 h-4 text-[#012147]" />
                        <span>{con.scenario}</span>
                      </h4>

                      <div className="space-y-2 text-xs font-mono">
                        <div className="flex justify-between py-1 border-b border-slate-200">
                          <span className="text-slate-500">Beban Selamat:</span>
                          <span className="text-emerald-700 font-bold">{con.survivedLoad}</span>
                        </div>
                        <div className="flex justify-between py-1 border-b border-slate-200">
                          <span className="text-slate-500">Beban Padam:</span>
                          <span className="text-[#D92525] font-bold">{con.shedLoad}</span>
                        </div>
                        <div className="flex justify-between py-1 border-b border-slate-200">
                          <span className="text-slate-500">Energy Supplied (ES):</span>
                          <span className="text-[#012147] font-bold">{con.energySupplied}</span>
                        </div>
                        <div className="flex justify-between py-1 border-b border-slate-200">
                          <span className="text-slate-500">Energy Not Supplied (ENS):</span>
                          <span className="text-slate-700">{con.ens}</span>
                        </div>
                        <div className="flex justify-between py-1">
                          <span className="text-slate-500">EENS Tahunan:</span>
                          <span className="text-[#B8860B] font-bold">{con.eens}</span>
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
                <div key={pIdx} className="p-5 rounded-2xl bg-rose-50/60 border border-rose-200 flex items-start gap-4">
                  <div className="p-2.5 rounded-xl bg-[#D92525] text-white shrink-0 shadow-xs">
                    <AlertTriangle className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-base font-extrabold text-[#D92525] font-mono block">
                      {prob.metric}
                    </span>
                    <h5 className="text-sm font-bold text-slate-900 mt-0.5">
                      {prob.label}
                    </h5>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">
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
