import React from 'react';
import { ExternalLink, Sprout } from 'lucide-react';
import { BRAND_INFO } from '../data/linksData';

export const BookCard: React.FC = () => {
  return (
    <section className="w-full max-w-md px-3 my-6">
      <a
        id="featured-experience-card"
        href={BRAND_INFO.websiteUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="w-full rounded-2xl p-3.5 bg-white border-2 border-[#8DB600] hover:border-[#2D5A27] shadow-xs hover:shadow-md transition-all duration-300 group flex items-center justify-between gap-3 relative overflow-hidden block"
      >
        <div className="flex items-center gap-3.5">
          {/* Thumbnail Image */}
          <div className="relative w-16 h-16 sm:w-18 sm:h-18 rounded-xl bg-[#2D5A27]/10 flex-shrink-0 shadow-md group-hover:rotate-1 transition-transform overflow-hidden border border-[#2D5A27]/20">
            <img
              src={BRAND_INFO.headerImageUrl}
              alt="Turismo Pedagógico - Fazenda Ituaú Terra de Gigantes"
              className="w-full h-full object-cover object-[76%_42%] scale-125"
            />
          </div>

          {/* Information */}
          <div className="text-left">
            <div className="flex items-center gap-1.5 mb-1">
              <span className="text-[10px] font-black uppercase tracking-wider text-white bg-[#2D5A27] px-2 py-0.5 rounded-full inline-flex items-center gap-1">
                <Sprout className="w-2.5 h-2.5 text-[#8DB600]" />
                <span>Projeto Educacional</span>
              </span>
            </div>

            <h3 className="text-sm font-extrabold text-[#111827] group-hover:text-[#2D5A27] transition-colors font-['Plus_Jakarta_Sans',sans-serif]">
              Turismo Pedagógico na Fazenda
            </h3>

            <p className="text-xs text-zinc-500 font-medium leading-relaxed">
              Onde os cinco sentidos despertam • <strong className="text-[#2D5A27]">Salto – SP</strong>
            </p>
          </div>
        </div>

        {/* Right Arrow / External Link Icon */}
        <div className="w-9 h-9 rounded-full bg-[#F4F7F1] border border-zinc-200 group-hover:bg-[#8DB600] group-hover:text-[#111827] group-hover:border-[#8DB600] text-[#2D5A27] flex items-center justify-center flex-shrink-0 transition-all">
          <ExternalLink className="w-4 h-4" />
        </div>
      </a>
    </section>
  );
};
