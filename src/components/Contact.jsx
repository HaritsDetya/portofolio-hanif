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
  Send,
  Sparkles
} from 'lucide-react';

export default function Contact() {
  const [copiedEmail1, setCopiedEmail1] = useState(false);
  const [copiedEmail2, setCopiedEmail2] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [customMessage, setCustomMessage] = useState('');
  const [senderName, setSenderName] = useState('');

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

  const handleSendCustomWA = (e) => {
    e.preventDefault();
    const text = `Halo Hanif, saya ${senderName || 'Rekan'}. ${customMessage || 'Saya tertarik dengan profil dan portofolio teknik elektro Anda.'}`;
    const url = `https://wa.me/6289607732340?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  return (
    <section id="contact" className="py-16 md:py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>LET'S CONNECT</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Hubungi & Kolaborasi
          </h2>
          <p className="mt-3 text-slate-400 text-sm sm:text-base max-w-2xl">
            Terbuka untuk kesempatan karir Full-Time (Electrical Engineer / Protection / Distribution), program Graduate Trainee / OJT, maupun proyek riset ketenagalistrikan.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Direct Channels & Cards */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-4">
            
            {/* WhatsApp Card */}
            <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-slate-700 transition-all shadow-xl">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center border border-emerald-500/20">
                    <MessageCircle className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-white">WhatsApp Direct</h4>
                    <p className="text-xs text-slate-400 font-mono mt-0.5">{personalInfo.phone}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={handleCopyPhone}
                    className="p-2 rounded-lg bg-slate-950 text-slate-400 hover:text-white border border-slate-800 text-xs flex items-center gap-1"
                    title="Salin Nomor"
                  >
                    {copiedPhone ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                  
                  <a
                    href={personalInfo.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3.5 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs flex items-center gap-1.5 transition-colors shadow-sm"
                  >
                    <span>Chat WA</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>

            {/* Email 1: UGM Official */}
            <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-slate-700 transition-all shadow-xl">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center border border-cyan-500/20">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">Email Resmi UGM</h4>
                    <p className="text-xs text-slate-400 font-mono mt-0.5 truncate max-w-[180px] sm:max-w-xs">{personalInfo.email}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={handleCopyEmail1}
                    className="p-2 rounded-lg bg-slate-950 text-slate-400 hover:text-white border border-slate-800 text-xs flex items-center gap-1"
                    title="Salin Email"
                  >
                    {copiedEmail1 ? <Check className="w-4 h-4 text-cyan-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                  
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="px-3 py-1.5 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs flex items-center gap-1 transition-colors shadow-sm"
                  >
                    <span>Kirim</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Email 2: Personal Gmail */}
            <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-slate-700 transition-all shadow-xl">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center border border-indigo-500/20">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">Email Pribadi</h4>
                    <p className="text-xs text-slate-400 font-mono mt-0.5 truncate max-w-[180px] sm:max-w-xs">{personalInfo.secondaryEmail}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={handleCopyEmail2}
                    className="p-2 rounded-lg bg-slate-950 text-slate-400 hover:text-white border border-slate-800 text-xs flex items-center gap-1"
                    title="Salin Email Pribadi"
                  >
                    {copiedEmail2 ? <Check className="w-4 h-4 text-indigo-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                  
                  <a
                    href={`mailto:${personalInfo.secondaryEmail}`}
                    className="px-3 py-1.5 rounded-lg bg-indigo-500 hover:bg-indigo-400 text-slate-950 font-bold text-xs flex items-center gap-1 transition-colors shadow-sm"
                  >
                    <span>Kirim</span>
                  </a>
                </div>
              </div>
            </div>

            {/* LinkedIn Card */}
            <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-slate-700 transition-all shadow-xl">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center border border-blue-500/20">
                    <Linkedin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">LinkedIn Profile</h4>
                    <p className="text-xs text-slate-400 font-mono mt-0.5">Muhamad Hanif Rahman Aziz</p>
                  </div>
                </div>

                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs flex items-center gap-1.5 transition-colors shadow-sm"
                >
                  <span>Profil</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Location Pill */}
            <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800/80 flex items-center gap-2.5 text-xs text-slate-400">
              <MapPin className="w-4 h-4 text-rose-400 shrink-0" />
              <span>Domisili: {personalInfo.location}</span>
            </div>

          </div>

          {/* Right Column: Quick Interactive WhatsApp Composer */}
          <div className="lg:col-span-6">
            <div className="h-full p-6 sm:p-8 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl flex flex-col justify-between">
              <div>
                <h3 className="text-lg font-bold text-white mb-1 flex items-center gap-2">
                  <Send className="w-4 h-4 text-cyan-400" />
                  <span>Kirim Pesan Instan ke WhatsApp</span>
                </h3>
                <p className="text-xs text-slate-400 mb-6">
                  Tulis pesan singkat di bawah ini dan otomatis terformat ke aplikasi WhatsApp Hanif.
                </p>

                <form onSubmit={handleSendCustomWA} className="space-y-4">
                  <div>
                    <label className="block text-xs font-mono text-slate-300 mb-1.5">
                      Nama / Perusahaan / Instansi Anda:
                    </label>
                    <input
                      type="text"
                      placeholder="Contoh: HR PT PLN / Recruiter Energi / Rekan Dosen"
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:border-cyan-500 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-slate-300 mb-1.5">
                      Pesan atau Tawaran Diskusi:
                    </label>
                    <textarea
                      rows="4"
                      placeholder="Contoh: Kami tertarik mengajak diskusi mengenai peluang karir Electrical Engineer / konsultasi optimasi sistem tenaga..."
                      value={customMessage}
                      onChange={(e) => setCustomMessage(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:border-cyan-500 transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/40 transition-all"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Lanjutkan Kirim ke WhatsApp</span>
                  </button>
                </form>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-800 text-center">
                <p className="text-[11px] text-slate-500">
                  Respon aktif biasanya dalam 1x24 jam di hari kerja.
                </p>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
