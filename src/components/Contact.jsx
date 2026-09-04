import React, { useState } from 'react';
import { personalInfo } from '../data/portfolioData';
import { 
  Mail, 
  MessageCircle, 
  Linkedin, 
  MapPin, 
  Copy, 
  Check, 
  ExternalLink,
  Sparkles,
  PhoneCall
} from 'lucide-react';

export default function Contact() {
  const [copiedEmail1, setCopiedEmail1] = useState(false);
  const [copiedEmail2, setCopiedEmail2] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const handleCopyEmail1 = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopiedEmail1(true);
    setTimeout(() => setCopiedEmail1(false), 2500);
  };

  const handleCopyEmail2 = () => {
    navigator.clipboard.writeText(personalInfo.secondaryEmail);
    setCopiedEmail2(true);
    setTimeout(() => setCopiedEmail2(false), 2500);
  };

  const handleCopyPhone = () => {
    navigator.clipboard.writeText(personalInfo.phone.replace(/[^0-9+]/g, ''));
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2500);
  };

  return (
    <section id="contact" className="py-16 md:py-24 relative overflow-hidden bg-slate-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-slate-300 text-[#012147] text-xs font-bold font-mono mb-3 shadow-2xs">
            <Sparkles className="w-3.5 h-3.5 text-[#B8860B]" />
            <span>LET'S CONNECT</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#012147] tracking-tight">
            Hubungi & Kolaborasi
          </h2>
          <p className="mt-3 text-slate-600 text-sm sm:text-base max-w-2xl">
            Terbuka untuk peluang karir Full-Time (Electrical Engineer, Protection & Substation, Distribution Planning, Renewable Energy / PLTS), program Management Trainee / OJT, maupun proyek riset rekayasa ketenagalistrikan.
          </p>
        </div>

        {/* Contact Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          
          {/* WhatsApp Card */}
          <div className="p-6 rounded-2xl bg-white border border-slate-200 hover:border-emerald-500 hover:shadow-lg transition-all shadow-sm">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center border border-emerald-200">
                  <MessageCircle className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-base font-bold text-slate-900">WhatsApp</h4>
                  <p className="text-xs text-slate-500 font-mono mt-0.5">{personalInfo.phone}</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleCopyPhone}
                  className="p-2 rounded-lg bg-slate-100 text-slate-600 hover:text-slate-900 border border-slate-200 text-xs flex items-center gap-1 cursor-pointer transition-colors"
                  title="Salin Nomor WhatsApp"
                >
                  {copiedPhone ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                </button>
                
                <a
                  href={personalInfo.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center gap-1.5 transition-colors shadow-xs"
                >
                  <span>Chat</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Email 1: UGM Official */}
          <div className="p-6 rounded-2xl bg-white border border-slate-200 hover:border-[#F1B82D] hover:shadow-lg transition-all shadow-sm">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-xl bg-slate-100 text-[#012147] flex items-center justify-center border border-slate-200">
                  <Mail className="w-6 h-6" />
                </div>
                <div className="min-w-0">
                  <h4 className="text-base font-bold text-slate-900">Email UGM Resmi</h4>
                  <p className="text-xs text-slate-500 font-mono mt-0.5 truncate max-w-[170px] sm:max-w-[210px]">{personalInfo.email}</p>
                </div>
              </div>

              <div className="flex items-center gap-2 flex-shrink-0">
                <button
                  onClick={handleCopyEmail1}
                  className="p-2 rounded-lg bg-slate-100 text-slate-600 hover:text-slate-900 border border-slate-200 text-xs flex items-center gap-1 cursor-pointer transition-colors"
                  title="Salin Email UGM"
                >
                  {copiedEmail1 ? <Check className="w-4 h-4 text-[#012147]" /> : <Copy className="w-4 h-4" />}
                </button>
                
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="px-3.5 py-2 rounded-lg bg-[#012147] hover:bg-[#0D3B66] text-white font-bold text-xs flex items-center gap-1 transition-colors shadow-xs"
                >
                  <span>Kirim</span>
                </a>
              </div>
            </div>
          </div>

          {/* Email 2: Personal Gmail */}
          <div className="p-6 rounded-2xl bg-white border border-slate-200 hover:border-blue-500 hover:shadow-lg transition-all shadow-sm">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-xl bg-blue-50 text-[#0D3B66] flex items-center justify-center border border-blue-200">
                  <Mail className="w-6 h-6" />
                </div>
                <div className="min-w-0">
                  <h4 className="text-base font-bold text-slate-900">Email Pribadi</h4>
                  <p className="text-xs text-slate-500 font-mono mt-0.5 truncate max-w-[170px] sm:max-w-[210px]">{personalInfo.secondaryEmail}</p>
                </div>
              </div>

              <div className="flex items-center gap-2 flex-shrink-0">
                <button
                  onClick={handleCopyEmail2}
                  className="p-2 rounded-lg bg-slate-100 text-slate-600 hover:text-slate-900 border border-slate-200 text-xs flex items-center gap-1 cursor-pointer transition-colors"
                  title="Salin Email Pribadi"
                >
                  {copiedEmail2 ? <Check className="w-4 h-4 text-[#0D3B66]" /> : <Copy className="w-4 h-4" />}
                </button>
                
                <a
                  href={`mailto:${personalInfo.secondaryEmail}`}
                  className="px-3.5 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-[#012147] border border-slate-200 font-bold text-xs flex items-center gap-1 transition-colors"
                >
                  <span>Kirim</span>
                </a>
              </div>
            </div>
          </div>

          {/* LinkedIn Card */}
          <div className="p-6 rounded-2xl bg-white border border-slate-200 hover:border-blue-600 hover:shadow-lg transition-all shadow-sm">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-xl bg-[#0A66C2]/10 text-[#0A66C2] flex items-center justify-center border border-[#0A66C2]/20">
                  <Linkedin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-base font-bold text-slate-900">LinkedIn</h4>
                  <p className="text-xs text-slate-500 font-mono mt-0.5">Muhamad Hanif Rahman Aziz</p>
                </div>
              </div>

              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-2 rounded-lg bg-[#0A66C2] hover:bg-[#084e96] text-white font-bold text-xs flex items-center gap-1.5 transition-colors shadow-xs"
              >
                <span>Profil</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

        </div>

        {/* Location & Ready-to-Work Banner */}
        <div className="mt-6 p-4 rounded-xl bg-white border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-600 shadow-2xs">
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-[#D92525] shrink-0" />
            <span><strong>Domisili:</strong> {personalInfo.location}</span>
          </div>
          <span className="inline-flex items-center gap-1.5 text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full font-semibold border border-emerald-200">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            Terbuka untuk Penempatan Kerja Seluruh Indonesia
          </span>
        </div>

      </div>
    </section>
  );
}
