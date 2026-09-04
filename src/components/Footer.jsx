import React from 'react';
import { personalInfo } from '../data/portfolioData';
import { ArrowUp, Linkedin, Mail, MessageCircle } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[#183860] bg-[#012147] text-white pt-10 pb-8 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-6 border-b border-[#0D3B66]">
          
          {/* Brand Info (Tanpa Logo) */}
          <div className="text-center md:text-left">
            <span className="font-extrabold text-white text-lg block tracking-tight">
              {personalInfo.name}
            </span>
            <span className="text-xs text-[#F1B82D] font-mono mt-0.5 block">
              Sarjana Terapan Teknik Elektro • Universitas Gadjah Mada
            </span>
          </div>

          {/* Social and Action icons */}
          <div className="flex items-center gap-2.5">
            <a
              href={personalInfo.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-white/10 hover:bg-emerald-600 text-slate-200 hover:text-white transition-colors border border-white/10"
              title="WhatsApp"
            >
              <MessageCircle className="w-4 h-4" />
            </a>

            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-white/10 hover:bg-[#0A66C2] text-slate-200 hover:text-white transition-colors border border-white/10"
              title="LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </a>

            <a
              href={`mailto:${personalInfo.email}`}
              className="p-2.5 rounded-xl bg-white/10 hover:bg-[#F1B82D] text-slate-200 hover:text-[#012147] transition-colors border border-white/10"
              title="Email UGM"
            >
              <Mail className="w-4 h-4" />
            </a>

            <button
              onClick={scrollToTop}
              className="p-2.5 rounded-xl bg-white/10 hover:bg-white text-slate-200 hover:text-[#012147] transition-colors border border-white/10 cursor-pointer ml-2"
              title="Kembali ke Atas"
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
