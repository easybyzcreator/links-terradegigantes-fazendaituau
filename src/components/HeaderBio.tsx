import React, { useState } from 'react';
import { BRAND_INFO, SOCIAL_LINKS } from '../data/linksData';
import {
  Instagram,
  Facebook,
  MessageCircle,
  Globe,
  Info,
  Sprout,
  Youtube,
  MapPin,
  Menu,
  X,
  Calendar,
  ExternalLink,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { PWAInstallButton } from './PWAInstallButton';

interface HeaderBioProps {
  onOpenAbout: () => void;
  onOpenMission: () => void;
}

const TikTokIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.8a8.26 8.26 0 0 0 4.76 1.5v-3.4a4.85 4.85 0 0 1-1-.21Z" />
  </svg>
);

export const HeaderBio: React.FC<HeaderBioProps> = ({ onOpenAbout, onOpenMission }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const getSocialIcon = (name: string) => {
    switch (name) {
      case 'Instagram':
        return <Instagram className="w-4 h-4 sm:w-5 sm:h-5" />;
      case 'Facebook':
        return <Facebook className="w-4 h-4 sm:w-5 sm:h-5" />;
      case 'WhatsApp':
        return <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5" />;
      case 'YouTube':
        return <Youtube className="w-4 h-4 sm:w-5 sm:h-5" />;
      case 'TikTok':
        return <TikTokIcon className="w-4 h-4 sm:w-5 sm:h-5" />;
      case 'Site Oficial':
        return <Globe className="w-4 h-4 sm:w-5 sm:h-5" />;
      default:
        return <Globe className="w-4 h-4 sm:w-5 sm:h-5" />;
    }
  };

  const handleScrollToWhatsApp = () => {
    setIsMenuOpen(false);
    const element = document.getElementById('whatsapp-contact-card');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="w-full relative pb-6 flex flex-col items-center text-center">
      {/* Dark Green Top Bar with Logo and 3-line Hamburger Menu */}
      <div className="relative w-[calc(100%+1rem)] sm:w-[calc(100%+2rem)] -mx-2 sm:-mx-4 -mt-5 bg-[#2D5A27] text-white px-4 py-2 flex items-center justify-between z-30 shadow-sm overflow-visible">
        <a
          href={BRAND_INFO.websiteUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center overflow-hidden"
          aria-label="Fazenda Ituaú – Terra de Gigantes"
        >
          <img
            src={BRAND_INFO.logoUrl}
            alt="Terra de Gigantes"
            className="h-[84px] -my-5 w-auto object-contain brightness-0 invert"
          />
        </a>

        <div className="flex items-center gap-2">
          <PWAInstallButton />
          <button
            id="btn-hamburger-menu"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="p-1.5 rounded-lg text-white hover:bg-white/10 transition-colors cursor-pointer"
            aria-label={isMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Hamburger Dropdown Drawer */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.nav
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18 }}
              className="absolute top-full left-0 right-0 bg-[#2D5A27] border-t border-white/15 shadow-xl px-4 py-3 flex flex-col gap-1.5 text-left z-40"
            >
              <button
                onClick={() => {
                  setIsMenuOpen(false);
                  onOpenAbout();
                }}
                className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-white/10 text-white text-xs font-bold transition-colors cursor-pointer"
              >
                <span className="flex items-center gap-2.5">
                  <Info className="w-4 h-4 text-[#8DB600]" />
                  <span>Fazenda</span>
                </span>
              </button>

              <button
                onClick={() => {
                  setIsMenuOpen(false);
                  onOpenMission();
                }}
                className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-white/10 text-white text-xs font-bold transition-colors cursor-pointer"
              >
                <span className="flex items-center gap-2.5">
                  <Sprout className="w-4 h-4 text-[#8DB600]" />
                  <span>Turismo Pedagógico</span>
                </span>
              </button>

              <a
                href={BRAND_INFO.agendamentoUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsMenuOpen(false)}
                className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl bg-[#8DB600] text-[#111827] text-xs font-black transition-colors"
              >
                <span className="flex items-center gap-2.5">
                  <Calendar className="w-4 h-4" />
                  <span>Pré-Agendamento</span>
                </span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              <a
                href={BRAND_INFO.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsMenuOpen(false)}
                className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-white/10 text-white text-xs font-bold transition-colors"
              >
                <span className="flex items-center gap-2.5">
                  <Globe className="w-4 h-4 text-[#8DB600]" />
                  <span>Site Oficial</span>
                </span>
                <ExternalLink className="w-3.5 h-3.5 opacity-75" />
              </a>

              <button
                onClick={handleScrollToWhatsApp}
                className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-white/10 text-white text-xs font-bold transition-colors cursor-pointer"
              >
                <span className="flex items-center gap-2.5">
                  <MessageCircle className="w-4 h-4 text-[#8DB600]" />
                  <span>Falar no WhatsApp</span>
                </span>
              </button>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>

      {/* Hero Cover Banner matching Reference Image 3 framing & text layout */}
      <div className="relative w-[calc(100%+1rem)] sm:w-[calc(100%+2rem)] -mx-2 sm:-mx-4 h-[330px] sm:h-[360px] overflow-hidden bg-[#1a2618]">
        <img
          src={BRAND_INFO.headerImageUrl}
          alt="Fazenda Ituaú – Terra de Gigantes"
          className="w-full h-full object-cover object-[65%_35%]"
        />
        {/* Clean directional left shadow matching Reference Image 3 */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/30 to-transparent" />

        {/* Hero Typography Overlay matching Reference Image 3 (3 clean lines on the left) */}
        <div className="absolute inset-0 flex flex-col justify-center items-start text-left px-4 sm:px-6 pb-8 z-10">
          <span className="text-[#8DB600] italic font-normal text-sm sm:text-base mb-1.5 drop-shadow-sm">
            Terra de Gigantes
          </span>
          <h2 className="text-white font-extrabold text-[22px] sm:text-[26px] leading-[1.15] tracking-tight drop-shadow-md font-['Plus_Jakarta_Sans',sans-serif]">
            Descubra um
            <br />
            mundo encantado
            <br />
            de aprendizado
          </h2>
        </div>
      </div>

      {/* Overlapping Circular Logo Emblem (reduced 30%) */}
      <div className="relative -mt-14 sm:-mt-16 mb-7 group cursor-pointer z-20" onClick={onOpenAbout}>
        <div className="absolute -inset-1 bg-[#8DB600] rounded-full blur-sm opacity-45 group-hover:opacity-75 transition duration-300" />
        <div className="relative w-[146px] h-[146px] sm:w-[168px] sm:h-[168px] rounded-full bg-white p-2.5 shadow-lg border-[3px] border-[#8DB600] flex items-center justify-center overflow-hidden">
          <img
            src={BRAND_INFO.logoLimeUrl}
            alt="Logo Terra de Gigantes - Fazenda Ituaú"
            className="w-full h-full object-contain scale-115 transform group-hover:scale-120 transition-transform duration-300"
          />
        </div>
      </div>

      {/* Brand Identity (Single line, no check icon) */}
      <div className="flex items-center justify-center mb-1.5 px-2 max-w-full">
        <h1 className="text-[16px] sm:text-[18px] font-black tracking-tight text-[#2D5A27] font-['Plus_Jakarta_Sans',sans-serif] whitespace-nowrap">
          {BRAND_INFO.fullName}
        </h1>
      </div>

      <p className="text-xs text-zinc-600 font-semibold mb-1.5 px-3">
        Turismo Rural &amp; Experiências
      </p>

      {/* Location badge right below Turismo Rural & Experiências */}
      <a
        href={BRAND_INFO.mapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1 text-[9px] text-[#2D5A27] hover:text-[#111827] font-bold bg-[#2D5A27]/8 hover:bg-[#8DB600]/20 border border-[#2D5A27]/15 px-2 py-0.5 rounded-full mb-4 mx-3 transition-colors"
      >
        <MapPin className="w-2.5 h-2.5 text-[#2D5A27] flex-shrink-0" />
        <span>Salto, SP</span>
      </a>

      {/* Bio Subtitle in light, non-bold handwritten font smaller than the brand title */}
      <p className="font-['Bad_Script',cursive] font-normal text-[14px] sm:text-[15px] text-zinc-600 max-w-sm leading-relaxed mb-5 px-4">
        {BRAND_INFO.bio}
      </p>

      {/* Social Icons row */}
      <div className="flex items-center justify-center flex-wrap gap-2.5 w-full max-w-sm px-3 mb-2">
        {SOCIAL_LINKS.map((social) => (
          <a
            key={social.name}
            id={`social-link-${social.name.toLowerCase().replace(/\s+/g, '-')}`}
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={social.ariaLabel}
            title={social.name}
            className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white hover:bg-[#8DB600] hover:text-[#111827] text-[#2D5A27] border border-zinc-200 hover:border-[#8DB600] shadow-xs hover:shadow-md flex items-center justify-center transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer"
          >
            {getSocialIcon(social.name)}
          </a>
        ))}
      </div>
    </header>
  );
};
