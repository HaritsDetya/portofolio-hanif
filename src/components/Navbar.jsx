import React, { useState, useEffect } from 'react';
import { personalInfo } from '../data/portfolioData';
import { 
  Menu, 
  X, 
  Download, 
  Zap, 
  ChevronRight
} from 'lucide-react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: "Tentang", href: "#about" },
    { name: "Proyek Terkini", href: "#featured-project" },
    { name: "Spesialisasi", href: "#specialization" },
    { name: "Skripsi & Riset", href: "#capstone" },
    { name: "Pengalaman & Pengabdian", href: "#experience" },
    { name: "Keahlian", href: "#skills" },
    { name: "Pendidikan", href: "#education" },
    { name: "Kontak", href: "#contact" }
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-white/95 backdrop-blur-md border-b border-slate-200/90 shadow-sm py-3.5' 
        : 'bg-transparent py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Brand Logo */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-[#012147] border border-[#F1B82D]/80 flex items-center justify-center text-[#F1B82D] font-bold shadow-md shadow-[#012147]/10 group-hover:scale-105 transition-transform">
              <Zap className="w-5 h-5 fill-[#F1B82D] text-[#F1B82D]" />
            </div>
            <div>
              <span className="font-extrabold text-lg tracking-tight text-[#012147] block leading-tight">
                {personalInfo.shortName}
              </span>
              <span className="text-[11px] font-mono text-[#B8860B] font-semibold block tracking-wider uppercase">
                UGM Electrical Eng.
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-1.5 bg-slate-100/90 p-1.5 rounded-full border border-slate-200/90 shadow-inner">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`px-3.5 py-1.5 text-xs font-semibold rounded-full transition-all duration-200 ${
                  link.name === 'Skripsi & Riset'
                    ? 'text-[#012147] bg-[#F1B82D]/25 border border-[#F1B82D]/60 hover:bg-[#F1B82D] hover:text-[#012147]'
                    : 'text-slate-600 hover:text-[#012147] hover:bg-white hover:shadow-xs'
                }`}
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Action CTAs */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href={personalInfo.resumePdf}
              download="Muhamad-Hanif-Rahman-Aziz-Resume.pdf"
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-bold text-[#012147] bg-gradient-to-r from-[#F1B82D] via-[#F5C247] to-[#E5A823] hover:from-[#E5A823] hover:to-[#D99A15] rounded-xl transition-all shadow-md shadow-[#F1B82D]/25 hover:shadow-[#F1B82D]/40 hover:-translate-y-0.5"
            >
              <Download className="w-3.5 h-3.5 stroke-[2.5]" />
              <span>Download CV</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-slate-100 border border-slate-200 text-slate-700 hover:text-[#012147]"
              aria-label="Open menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white/98 backdrop-blur-xl border-b border-slate-200 px-5 pt-3 pb-6 mt-3 animate-in fade-in slide-in-from-top-4 duration-200 shadow-xl">
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between px-4 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-100 hover:text-[#012147] transition-colors"
              >
                <span>{link.name}</span>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </a>
            ))}
            
            <div className="pt-3 mt-2 border-t border-slate-200 flex flex-col gap-2.5">
              <a
                href={personalInfo.resumePdf}
                download="Muhamad-Hanif-Rahman-Aziz-Resume.pdf"
                className="flex items-center justify-center gap-2 w-full py-2.5 text-sm font-bold text-[#012147] bg-gradient-to-r from-[#F1B82D] to-[#E5A823] rounded-lg shadow-sm"
              >
                <Download className="w-4 h-4" />
                <span>Download Resume (PDF)</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
