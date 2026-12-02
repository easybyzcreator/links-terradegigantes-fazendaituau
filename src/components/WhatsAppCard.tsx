import React, { useState, useEffect } from 'react';
import { BRAND_INFO, WHATSAPP_OPTIONS } from '../data/linksData';
import { MessageCircle, MapPin, Send, Sparkles } from 'lucide-react';

interface WhatsAppCardProps {
  initialOptionId?: string;
}

export const WhatsAppCard: React.FC<WhatsAppCardProps> = ({ initialOptionId = 'instagram' }) => {
  const [selectedOption, setSelectedOption] = useState<string>(initialOptionId);
  const [customMessage, setCustomMessage] = useState<string>('');

  useEffect(() => {
    setSelectedOption(initialOptionId);
  }, [initialOptionId]);

  const currentOption = WHATSAPP_OPTIONS.find((o) => o.id === selectedOption) || WHATSAPP_OPTIONS[0];
  const activeMessage = customMessage || currentOption.message;
  const whatsappUrl = `https://wa.me/${BRAND_INFO.phoneRaw}?text=${encodeURIComponent(activeMessage)}`;

  return (
    <section className="w-full max-w-md px-3 my-6">
      <div
        id="whatsapp-contact-card"
        className="w-full rounded-3xl p-4 sm:p-5 bg-[#2D5A27] text-white shadow-xl relative overflow-hidden border border-[#8DB600]/40"
      >
        {/* Top bar with WhatsApp info */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#111827] text-[#8DB600] flex items-center justify-center shadow-md flex-shrink-0 border border-[#8DB600]/30">
              <MessageCircle className="w-6 h-6" />
            </div>
            <div className="text-left">
              <div className="flex items-center gap-1.5">
                <h2 className="text-sm font-black text-white tracking-wide uppercase font-['Plus_Jakarta_Sans',sans-serif]">
                  WhatsApp Oficial
                </h2>
                <span className="inline-block w-2 h-2 rounded-full bg-[#8DB600] animate-pulse" title="Online" />
              </div>
              <p className="text-xs font-black text-[#8DB600]">
                {BRAND_INFO.phoneDisplay}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1 text-[11px] font-black text-white bg-[#111827]/40 border border-white/15 px-2.5 py-1 rounded-full">
            <MapPin className="w-3 h-3 text-[#8DB600]" />
            <span>Salto • SP</span>
          </div>
        </div>

        {/* Message Selector Pills */}
        <div className="mb-3">
          <p className="text-[11px] font-black text-white/95 uppercase tracking-wider mb-2 flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-[#8DB600]" />
            <span>Escolha o assunto da sua mensagem:</span>
          </p>
          <div className="grid grid-cols-2 gap-1.5">
            {WHATSAPP_OPTIONS.map((option) => (
              <button
                key={option.id}
                id={`whatsapp-tab-${option.id}`}
                onClick={() => {
                  setSelectedOption(option.id);
                  setCustomMessage('');
                }}
                className={`px-2.5 py-2 rounded-xl text-xs transition-all duration-200 text-left border cursor-pointer font-extrabold ${
                  selectedOption === option.id
                    ? 'bg-[#8DB600] text-[#111827] border-[#8DB600] shadow-sm'
                    : 'bg-white/95 hover:bg-white text-[#111827] border-white/40 shadow-xs'
                }`}
              >
                <div className="truncate">{option.label}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Pre-formatted message preview */}
        <div className="mb-4 text-left">
          <div className="p-3 rounded-xl bg-white/95 border border-white/30 text-xs text-[#111827] italic leading-relaxed shadow-xs font-medium">
            "{activeMessage}"
          </div>
        </div>

        {/* Big Action CTA Button */}
        <a
          id="btn-send-whatsapp"
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full py-3.5 px-4 rounded-2xl bg-[#111827] hover:bg-black text-white font-black text-sm uppercase tracking-wider shadow-lg hover:shadow-xl active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer border border-[#8DB600]/30"
        >
          <Send className="w-4 h-4 text-[#8DB600]" />
          <span>Iniciar conversa no WhatsApp →</span>
        </a>
      </div>
    </section>
  );
};
