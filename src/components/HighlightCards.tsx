import React, { useRef } from 'react';
import { HIGHLIGHT_CARDS } from '../data/linksData';
import { ExternalLink, Play, ChevronRight } from 'lucide-react';

export const HighlightCards: React.FC = () => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const handleScrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: 180, behavior: 'smooth' });
    }
  };

  return (
    <section className="w-full max-w-md px-3 my-6">
      {/* Section Header */}
      <div className="flex items-center justify-between mb-3.5 px-1">
        <div className="flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-[#2D5A27]">
          <Play className="w-3 h-3 text-[#8DB600] fill-[#8DB600]" />
          <span>Conheça a Terra de Gigantes</span>
        </div>
      </div>

      {/* Horizontal Scroll of Visual Poster Cards with right scroll arrow hint */}
      <div className="relative">
        <div
          ref={scrollContainerRef}
          className="flex gap-3 overflow-x-auto pb-2 pr-8 scrollbar-none snap-x snap-mandatory"
        >
          {HIGHLIGHT_CARDS.map((card) => (
            <a
              key={card.id}
              id={`highlight-card-${card.id}`}
              href={card.url}
              target="_blank"
              rel="noopener noreferrer"
              className="snap-start flex-shrink-0 w-36 sm:w-40 rounded-2xl overflow-hidden bg-white border border-zinc-200 hover:border-[#8DB600] shadow-xs hover:shadow-md transition-all duration-300 group flex flex-col justify-between relative hover:-translate-y-1"
            >
              {/* Image Container with Dark Vignette */}
              <div className="relative h-44 w-full overflow-hidden bg-[#111827]">
                <img
                  src={card.imageUrl}
                  alt={card.title}
                  className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500 opacity-90 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111827]/90 via-[#111827]/30 to-transparent" />

                {/* Category pill on top */}
                <div className="absolute top-2 left-2">
                  <span className="text-[9px] font-black uppercase tracking-wider bg-[#8DB600] text-[#111827] px-2 py-0.5 rounded-md shadow-xs">
                    {card.category}
                  </span>
                </div>

                {/* Title on the bottom of image */}
                <div className="absolute bottom-2 left-2 right-2">
                  <h3 className="text-xs font-black text-white leading-tight drop-shadow-md">
                    {card.title}
                  </h3>
                </div>
              </div>

              {/* Bottom Button Pill */}
              <div className="p-2 bg-white border-t border-zinc-100">
                <div className="w-full py-2 px-2 rounded-lg bg-[#8DB600] group-hover:bg-[#2D5A27] text-[#111827] group-hover:text-white font-extrabold text-[10px] uppercase tracking-wider text-center transition-colors duration-200 flex items-center justify-center gap-1 shadow-xs">
                  <span>{card.buttonText}</span>
                  <ExternalLink className="w-2.5 h-2.5 opacity-80 group-hover:opacity-100" />
                </div>
              </div>
            </a>
          ))}
        </div>

        {/* Scroll Right Arrow Indicator */}
        <button
          type="button"
          onClick={handleScrollRight}
          aria-label="Ver mais destaques para o lado"
          title="Role para o lado"
          className="absolute right-0.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-[#2D5A27]/95 hover:bg-[#2D5A27] text-[#8DB600] border border-[#8DB600] shadow-lg flex items-center justify-center cursor-pointer transition-transform hover:scale-105 active:scale-95 z-10"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </section>
  );
};
