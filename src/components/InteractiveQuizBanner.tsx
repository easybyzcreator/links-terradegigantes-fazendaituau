import React, { useState } from 'react';
import {
  Sparkles,
  ArrowRight,
  X,
  Sprout,
  Calendar,
  Utensils,
  Users,
  MapPin,
  MessageCircle,
  Globe,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { BRAND_INFO } from '../data/linksData';

interface InteractiveQuizBannerProps {
  onSelectWhatsApp: (messageKey: string) => void;
}

export const InteractiveQuizBanner: React.FC<InteractiveQuizBannerProps> = ({ onSelectWhatsApp }) => {
  const [isOpen, setIsOpen] = useState(false);

  const options = [
    {
      id: 'pedagogico',
      title: 'Turismo Pedagógico para Escolas',
      description: 'Onde os cinco sentidos despertam em vivências no campo',
      icon: <Sprout className="w-5 h-5 text-[#2D5A27]" />,
      action: () => onSelectWhatsApp('escola'),
    },
    {
      id: 'pre-agendamento',
      title: 'Pré-Agendamento de Visita',
      description: 'Escolha a melhor data para sua escola ou grupo',
      icon: <Calendar className="w-5 h-5 text-[#2D5A27]" />,
      url: BRAND_INFO.agendamentoUrl,
    },
    {
      id: 'familia',
      title: 'Visitas em Família & Lazer',
      description: 'Passeios rurais em meio à natureza em Salto (SP)',
      icon: <Users className="w-5 h-5 text-[#2D5A27]" />,
      action: () => onSelectWhatsApp('familia'),
    },
    {
      id: 'gastronomia',
      title: 'Gastronomia Afetiva & Cardápio',
      description: 'Sabores autênticos preparados na fazenda',
      icon: <Utensils className="w-5 h-5 text-[#2D5A27]" />,
      action: () => onSelectWhatsApp('gastronomia'),
    },
    {
      id: 'site',
      title: 'Acessar Site Oficial',
      description: 'Conheça toda a estrutura em fazendaituau.com.br',
      icon: <Globe className="w-5 h-5 text-[#2D5A27]" />,
      url: BRAND_INFO.websiteUrl,
    },
    {
      id: 'mapa',
      title: 'Como Chegar na Fazenda',
      description: 'Estrada Velha Salto Capivari, Km 07 – Salto/SP',
      icon: <MapPin className="w-5 h-5 text-[#2D5A27]" />,
      url: BRAND_INFO.mapsUrl,
    },
    {
      id: 'whatsapp-direto',
      title: 'Falar direto no WhatsApp',
      description: `Atendimento oficial ${BRAND_INFO.phone}`,
      icon: <MessageCircle className="w-5 h-5 text-[#2D5A27]" />,
      action: () => onSelectWhatsApp('instagram'),
    },
  ];

  return (
    <div className="w-full max-w-md px-3 my-6">
      <div
        id="interactive-guide-trigger"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full rounded-2xl p-4 bg-white border-2 border-[#8DB600] hover:border-[#2D5A27] shadow-xs hover:shadow-md transition-all duration-300 cursor-pointer flex items-center justify-between gap-3 group relative overflow-hidden"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#2D5A27] flex items-center justify-center text-[#8DB600] flex-shrink-0 group-hover:bg-[#8DB600] group-hover:text-[#111827] transition-colors duration-300">
            <Sparkles className="w-5 h-5" />
          </div>
          <div className="text-left">
            <h2 className="text-sm font-black text-[#111827] tracking-tight flex items-center gap-1.5 font-['Plus_Jakarta_Sans',sans-serif]">
              Como podemos te ajudar hoje?
            </h2>
            <p className="text-xs text-zinc-500 font-medium leading-snug">
              Descubra em 1 clique o melhor caminho para você ou sua escola
            </p>
          </div>
        </div>

        <div className="w-8 h-8 rounded-full bg-zinc-100 border border-zinc-200 flex items-center justify-center text-[#2D5A27] group-hover:text-[#111827] group-hover:bg-[#8DB600] group-hover:border-[#8DB600] flex-shrink-0 transition-colors">
          {isOpen ? <X className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
        </div>
      </div>

      {/* Expanded Interactive Options Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="mt-2.5 p-3 rounded-2xl bg-white border border-zinc-200 shadow-xl space-y-2">
              <p className="text-[11px] font-black uppercase tracking-wider text-[#2D5A27] px-1 pt-1">
                Selecione o seu perfil / interesse:
              </p>
              <div className="grid grid-cols-1 gap-2">
                {options.map((opt) =>
                  opt.url ? (
                    <a
                      key={opt.id}
                      id={`quiz-option-${opt.id}`}
                      href={opt.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between p-2.5 rounded-xl bg-[#F8FAF6] hover:bg-[#8DB600]/15 border border-zinc-200 hover:border-[#8DB600] transition-all duration-200 group"
                    >
                      <div className="flex items-center gap-2.5">
                        <div className="p-1.5 rounded-lg bg-white border border-zinc-200 shadow-xs">
                          {opt.icon}
                        </div>
                        <div className="text-left">
                          <p className="text-xs font-black text-[#111827] group-hover:text-[#2D5A27]">
                            {opt.title}
                          </p>
                          <p className="text-[10px] text-zinc-500 font-medium">
                            {opt.description}
                          </p>
                        </div>
                      </div>
                      <ArrowRight className="w-3.5 h-3.5 text-zinc-400 group-hover:text-[#2D5A27] group-hover:translate-x-0.5 transition-all" />
                    </a>
                  ) : (
                    <button
                      key={opt.id}
                      id={`quiz-option-${opt.id}`}
                      onClick={() => {
                        opt.action?.();
                        setIsOpen(false);
                      }}
                      className="flex items-center justify-between p-2.5 rounded-xl bg-[#F8FAF6] hover:bg-[#8DB600]/15 border border-zinc-200 hover:border-[#8DB600] transition-all duration-200 group cursor-pointer text-left w-full"
                    >
                      <div className="flex items-center gap-2.5">
                        <div className="p-1.5 rounded-lg bg-white border border-zinc-200 shadow-xs">
                          {opt.icon}
                        </div>
                        <div>
                          <p className="text-xs font-black text-[#111827] group-hover:text-[#2D5A27]">
                            {opt.title}
                          </p>
                          <p className="text-[10px] text-zinc-500 font-medium">
                            {opt.description}
                          </p>
                        </div>
                      </div>
                      <ArrowRight className="w-3.5 h-3.5 text-zinc-400 group-hover:text-[#2D5A27] group-hover:translate-x-0.5 transition-all" />
                    </button>
                  )
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
