import React from 'react';
import { X, MapPin, MessageCircle, Sprout, Utensils, Heart, Calendar, ExternalLink, Globe } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { BRAND_INFO } from '../data/linksData';

interface AboutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AboutModal: React.FC<AboutModalProps> = ({ isOpen, onClose }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
          />

          {/* Modal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-md max-h-[90vh] overflow-y-auto bg-white border border-zinc-200 rounded-3xl p-6 shadow-2xl z-10 text-left"
          >
            {/* Close Button */}
            <button
              id="btn-close-about-modal"
              onClick={onClose}
              className="absolute top-4 right-4 p-2 rounded-full bg-zinc-100 text-zinc-600 hover:text-[#111827] hover:bg-zinc-200 transition-colors cursor-pointer"
              aria-label="Fechar"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Header / Avatar with official logo */}
            <div className="flex items-center gap-3.5 mb-4 pr-6">
              <div className="relative w-16 h-16 rounded-2xl bg-white p-1.5 border-2 border-[#8DB600] shadow-sm flex items-center justify-center overflow-hidden flex-shrink-0">
                <img
                  src={BRAND_INFO.logoUrl}
                  alt="Fazenda Ituaú – Terra de Gigantes"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <span className="text-[10px] font-black text-[#111827] bg-[#8DB600] px-2 py-0.5 rounded-md uppercase tracking-wider">
                  QUEM SOMOS
                </span>
                <h2 className="text-lg font-extrabold text-[#2D5A27] font-['Plus_Jakarta_Sans',sans-serif] mt-1 leading-tight">
                  Fazenda Ituaú – Terra de Gigantes
                </h2>
                <p className="text-xs text-zinc-500 font-medium">
                  Salto – SP • Turismo Rural &amp; Pedagógico
                </p>
              </div>
            </div>

            {/* Main Story Text */}
            <div className="space-y-3 text-xs sm:text-sm text-zinc-700 leading-relaxed font-normal">
              <p>
                {BRAND_INFO.bio}.
              </p>
              <p>
                Localizada em <strong className="text-[#2D5A27] font-extrabold">Salto (SP)</strong>, a Terra de Gigantes proporciona um contato verdadeiro com a terra, cultivos em campo aberto e estufas, hidroponia e vivências que despertam os cinco sentidos.
              </p>

              {/* Value highlights grid */}
              <div className="grid grid-cols-2 gap-2 my-4 pt-2">
                <div className="p-2.5 rounded-xl bg-[#F4F7F1] border border-[#2D5A27]/15">
                  <Sprout className="w-4 h-4 text-[#2D5A27] mb-1" />
                  <p className="font-extrabold text-[#111827] text-xs">Turismo Pedagógico</p>
                  <p className="text-[10px] text-zinc-500">Cultivo, solo, água e preservação</p>
                </div>
                <div className="p-2.5 rounded-xl bg-[#8DB600]/10 border border-[#8DB600]/30">
                  <Utensils className="w-4 h-4 text-[#2D5A27] mb-1" />
                  <p className="font-extrabold text-[#111827] text-xs">Gastronomia Afetiva</p>
                  <p className="text-[10px] text-zinc-500">Alimentação saudável e saborosa</p>
                </div>
                <div className="p-2.5 rounded-xl bg-[#F4F7F1] border border-[#2D5A27]/15">
                  <Calendar className="w-4 h-4 text-[#2D5A27] mb-1" />
                  <p className="font-extrabold text-[#111827] text-xs">Eventos &amp; Lazer</p>
                  <p className="text-[10px] text-zinc-500">Encontros e vivências na natureza</p>
                </div>
                <div className="p-2.5 rounded-xl bg-[#8DB600]/10 border border-[#8DB600]/30">
                  <Heart className="w-4 h-4 text-[#2D5A27] mb-1" />
                  <p className="font-extrabold text-[#111827] text-xs">Cinco Sentidos</p>
                  <p className="text-[10px] text-zinc-500">Sentir a natureza faz viajar</p>
                </div>
              </div>

              <div className="text-[#111827] bg-[#F4F7F1] p-3 rounded-xl border border-[#8DB600]/40 font-semibold text-xs leading-relaxed flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#2D5A27] flex-shrink-0 mt-0.5" />
                <span>{BRAND_INFO.address}</span>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="mt-5 pt-4 border-t border-zinc-200 space-y-2">
              <a
                id="modal-btn-site"
                href={BRAND_INFO.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 px-4 rounded-xl bg-[#8DB600] hover:bg-[#9ec900] text-[#111827] font-extrabold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-colors shadow-xs"
              >
                <Globe className="w-4 h-4" />
                <span>Visitar Site Oficial</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-80" />
              </a>

              <a
                id="modal-btn-whatsapp"
                href={`https://wa.me/${BRAND_INFO.phoneRaw}?text=${encodeURIComponent('Olá! Li sobre a Fazenda Ituaú – Terra de Gigantes e gostaria de mais informações.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 px-4 rounded-xl bg-[#2D5A27] hover:bg-[#23471e] text-white font-bold text-xs flex items-center justify-center gap-2 transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#8DB600]" />
                <span>Falar no WhatsApp {BRAND_INFO.phone}</span>
              </a>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
