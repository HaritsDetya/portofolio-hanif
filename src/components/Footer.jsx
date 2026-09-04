import React from 'react';
import { personalInfo } from '../data/portfolioData';
import { Zap, ArrowUp, Download, Linkedin, Mail, MessageCircle } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[#183860] bg-[#012147] text-white pt-12 pb-8 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-[#0D3B66]">
          
          {/* Brand Info */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/10 border border-[#F1B82D]/60 flex items-center justify-center text-[#F1B82D] font-bold shadow-md shadow-black/20">
              <Zap className="w-5 h-5 fill-[#F1B82D] text-[#F1B82D]" />
            </div>
            <div>
              <span className="font-extrabold text-white text-base block">
                {personalInfo.name}
              </span>
              <span className="text-xs text-[#F1B82D] font-mono">
                Sarjana Terapan Teknik Elektro • Universitas Gadjah Mada
              </span>
            </div>
          </div>

          {/* Social and Action icons */}
          <div className="flex items-center gap-3">
            <a
              href={personalInfo.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-white/10 hover:bg-emerald-500 hover:text-white border border-white/10 text-slate-200 transition-colors"
              title="WhatsApp"
            >
              <MessageCircle className="w-4 h-4" />
            </a>

            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-white/10 hover:bg-blue-600 hover:text-white border border-white/10 text-slate-200 transition-colors"
              title="LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </a>

            <a
              href={`mailto:${personalInfo.email}`}
              className="p-2.5 rounded-xl bg-white/10 hover:bg-[#F1B82D] hover:text-[#012147] border border-white/10 text-slate-200 transition-colors"
              title="Email"
            >
              <Mail className="w-4 h-4" />
            </a>

            <a
              href={personalInfo.resumePdf}
              download="Muhamad-Hanif-Rahman-Aziz-Resume.pdf"
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#F1B82D] hover:bg-[#E5A823] text-[#012147] font-extrabold text-xs transition-colors shadow-sm"
            >
              <Download className="w-3.5 h-3.5 stroke-[2.5]" />
              <span>Resume</span>
            </a>

            <button
              onClick={scrollToTop}
              className="p-2.5 rounded-xl bg-white/10 hover:bg-white hover:text-[#012147] border border-white/10 text-slate-200 transition-colors cursor-pointer"
              title="Back to Top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>

        </div>

        {/* Bottom Credits */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-300 gap-2">
          <p>© {new Date().getFullYear()} {personalInfo.name}. All rights reserved.</p>
          <p className="flex items-center gap-1 text-[#F1B82D] font-semibold">
            Departemen Teknik Elektro & Informatika • Sekolah Vokasi UGM
          </p>
        </div>

      </div>
    </footer>
  );
}
