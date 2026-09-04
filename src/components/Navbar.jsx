import React, { useState, useEffect } from 'react';
import { personalInfo } from '../data/portfolioData';
import { 
  Menu, 
  X, 
  Mail,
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
    { name: "Pendidikan", href: "#education" },
    { name: "Skripsi & Riset", href: "#capstone" },
    { name: "Pengalaman & Pengabdian", href: "#experience" },
    { name: "Keahlian", href: "#skills" },
    { name: "Kontak", href: "#contact" }
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-white/95 backdrop-blur-md border-b border-slate-200/90 shadow-sm py-3' 
        : 'bg-white/80 backdrop-blur-xs py-4 border-b border-slate-100'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          
          {/* Brand Name (Tanpa Logo, Nama Lengkap Rapi) */}
          <a href="#" className="flex flex-col group py-0.5">
            <span className="font-extrabold text-base sm:text-lg tracking-tight text-[#012147] group-hover:text-[#0D3B66] transition-colors whitespace-nowrap">
              {personalInfo.name}
            </span>
            <span className="text-[11px] font-mono text-[#B8860B] font-semibold tracking-wider uppercase">
              Teknologi Rekayasa Elektro • UGM
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center gap-1 bg-slate-100/90 p-1.5 rounded-full border border-slate-200/90 shadow-inner">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`px-3 py-1.5 text-xs font-semibold rounded-full transition-all duration-200 whitespace-nowrap ${
                  link.name === 'Proyek Terkini'
                    ? 'text-[#012147] bg-[#F1B82D]/30 border border-[#F1B82D]/60 hover:bg-[#F1B82D] hover:text-[#012147]'
                    : 'text-slate-600 hover:text-[#012147] hover:bg-white hover:shadow-xs'
                }`}
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Medium/Small Desktop Navigation (Compact view for md to lg) */}
          <nav className="hidden md:flex xl:hidden items-center gap-1">
            {navLinks.slice(0, 5).map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="px-2.5 py-1 text-xs font-medium text-slate-700 hover:text-[#012147] rounded-lg hover:bg-slate-100 transition-colors"
              >
                {link.name}
              </a>
            ))}
            <a
              href="#contact"
              className="ml-1 px-3 py-1.5 rounded-lg text-xs font-bold text-white bg-[#012147] hover:bg-[#0D3B66] transition-colors"
            >
              Kontak
            </a>
          </nav>

          {/* Right Action: Clean Contact Button */}
          <div className="hidden xl:flex items-center">
            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-white bg-[#012147] hover:bg-[#0D3B66] rounded-xl transition-all shadow-sm hover:shadow hover:-translate-y-0.5"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>Hubungi Saya</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-slate-100 border border-slate-200 text-slate-700 hover:text-[#012147] cursor-pointer"
              aria-label="Buka Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white/98 backdrop-blur-xl border-b border-slate-200 px-5 pt-3 pb-6 mt-3 shadow-xl">
          <div className="flex flex-col gap-1.5">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between px-3.5 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-100 hover:text-[#012147] transition-colors"
              >
                <span>{link.name}</span>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
