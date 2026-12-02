import React from 'react';
import { X, Sprout, MessageCircle, CheckCircle2, Globe } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { BRAND_INFO } from '../data/linksData';

interface TeamModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const TeamModal: React.FC<TeamModalProps> = ({ isOpen, onClose }) => {
  const objetivos = [
    'Vivenciar formas de cultivos em campo aberto e estufas.',
    'Entender a importância da água e manejo correto de irrigação.',
    'Demonstração da importância do solo e novas técnicas (hidroponia).',
    'Abordar questões ambientais e preservação.',
    'Alimentação balanceada por meio de atividades lúdicas.',
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4">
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
            className="relative w-full max-w-md max-h-[90vh] overflow-y-auto bg-white border border-zinc-200 rounded-3xl p-5 sm:p-6 shadow-2xl z-10 text-left"
          >
            {/* Close Button */}
            <button
              id="btn-close-mission-modal"
              onClick={onClose}
              className="absolute top-4 right-4 p-2 rounded-full bg-zinc-100 text-zinc-600 hover:text-[#111827] hover:bg-zinc-200 transition-colors cursor-pointer"
              aria-label="Fechar"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Header */}
            <div className="mb-4 pr-6 sm:pr-0 text-center flex flex-col items-center">
              <div className="inline-flex items-center gap-1.5 text-[10px] font-black text-[#111827] bg-[#8DB600] px-2.5 py-0.5 rounded-md uppercase tracking-wider mb-2">
                <Sprout className="w-3 h-3" />
                <span>PROJETO EDUCACIONAL</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#2D5A27] font-['Plus_Jakarta_Sans',sans-serif] leading-tight text-center">
                Terra de Gigantes: Onde os cinco sentidos despertam
              </h2>
              <p className="text-xs text-[#111827] font-semibold mt-2.5 leading-relaxed bg-[#F4F7F1] p-3 rounded-xl border border-[#8DB600]/40 text-center w-full italic">
                "Transmitir aos visitantes a importância de uma alimentação saudável."
              </p>
            </div>

            {/* Objetivos List */}
            <div className="space-y-2.5 my-4">
              <p className="text-xs font-black uppercase tracking-wider text-[#2D5A27] px-1">
                Nossos Objetivos
              </p>
              {objetivos.map((item, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-2xl bg-[#F8FAF6] border border-[#8DB600]/30 flex items-start gap-2.5 shadow-xs"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#8DB600] flex-shrink-0 mt-0.5" />
                  <p className="text-xs text-zinc-700 leading-relaxed font-medium">
                    {item}
                  </p>
                </div>
              ))}
            </div>

            {/* Direct CTA */}
            <div className="mt-5 pt-3 border-t border-zinc-200 space-y-2">
              <a
                id="modal-mission-btn-agendamento"
                href={BRAND_INFO.agendamentoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 px-4 rounded-xl bg-[#8DB600] hover:bg-[#9ec900] text-[#111827] font-extrabold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-xs"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Agendar Visita Pedagógica</span>
              </a>
              <a
                href={BRAND_INFO.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 px-4 rounded-xl bg-[#2D5A27] hover:bg-[#23471e] text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all"
              >
                <Globe className="w-4 h-4 text-[#8DB600]" />
                <span>Ver Detalhes no Site</span>
              </a>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
