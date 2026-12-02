import React, { useState } from 'react';
import { BRAND_INFO, PHOTO_GALLERY } from '../data/linksData';
import { Instagram, Heart, MessageCircle, Send, Bookmark } from 'lucide-react';

export const PhotoStrip: React.FC = () => {
  const [likes, setLikes] = useState<{ [key: number]: { count: number; active: boolean } }>({
    0: { count: 94, active: false },
    1: { count: 128, active: false },
    2: { count: 105, active: false },
    3: { count: 162, active: false },
  });

  const toggleLike = (e: React.MouseEvent, index: number) => {
    e.preventDefault();
    e.stopPropagation();
    setLikes((prev) => {
      const current = prev[index] || { count: 50, active: false };
      return {
        ...prev,
        [index]: {
          count: current.active ? current.count - 1 : current.count + 1,
          active: !current.active,
        },
      };
    });
  };

  return (
    <section className="w-full max-w-md px-3 my-6">
      {/* Section Header */}
      <div className="flex items-center justify-between mb-3 px-1 gap-2">
        <a
          id="instagram-feed-header-link"
          href={BRAND_INFO.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 text-[11px] font-black uppercase tracking-wider text-[#2D5A27] hover:text-[#111827] transition-colors truncate"
        >
          <Instagram className="w-3.5 h-3.5 text-[#8DB600] flex-shrink-0" />
          <span className="truncate">@TERRADEGIGANTES_OFICIAL</span>
        </a>
        <a
          id="instagram-follow-btn"
          href={BRAND_INFO.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[11px] font-extrabold text-[#111827] bg-[#8DB600] hover:bg-[#9ec900] px-3 py-1 rounded-full shadow-xs transition-all flex-shrink-0"
        >
          Seguir +
        </a>
      </div>

      {/* Stories / Moments Carousel */}
      <div className="flex gap-2.5 overflow-x-auto pb-2 scrollbar-none snap-x snap-mandatory">
        {PHOTO_GALLERY.map((photo, index) => {
          const isLiked = likes[index]?.active;
          const likeCount = likes[index]?.count || 50;

          return (
            <div
              key={index}
              id={`instagram-photo-card-${index}`}
              className="snap-start flex-shrink-0 w-36 sm:w-40 rounded-2xl overflow-hidden bg-white border border-zinc-200 shadow-xs relative group flex flex-col justify-between"
            >
              {/* Photo Image with Link */}
              <div className="relative h-56 w-full overflow-hidden bg-[#111827]">
                <a
                  href={photo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full h-full"
                >
                  <img
                    src={photo.imageUrl}
                    alt={photo.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111827]/90 via-[#111827]/20 to-transparent" />

                  {/* Top Instagram tag */}
                  <div className="absolute top-2 left-2 flex items-center gap-1 bg-[#2D5A27]/90 backdrop-blur-sm px-1.5 py-0.5 rounded text-[9px] font-bold text-[#8DB600]">
                    <Instagram className="w-2.5 h-2.5 text-[#8DB600]" />
                    <span>{photo.tag}</span>
                  </div>

                  {/* Bottom title & description */}
                  <div className="absolute bottom-10 left-2 right-2 text-left">
                    <p className="text-[11px] font-black text-white leading-tight">
                      {photo.title}
                    </p>
                    <p className="text-[9px] text-zinc-300 line-clamp-1">
                      {photo.subtitle}
                    </p>
                  </div>
                </a>

                {/* Instagram action icons */}
                <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between pt-1 border-t border-white/20 text-white z-10">
                  <div className="flex items-center gap-2">
                    <button
                      id={`btn-like-photo-${index}`}
                      onClick={(e) => toggleLike(e, index)}
                      className="cursor-pointer flex items-center gap-1"
                      title="Curtir"
                    >
                      <Heart
                        className={`w-3.5 h-3.5 transition-transform ${
                          isLiked ? 'fill-rose-500 text-rose-500 scale-125' : 'hover:text-rose-400'
                        }`}
                      />
                      <span className="text-[9px] font-bold">{likeCount}</span>
                    </button>
                    <a
                      href={photo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#8DB600]"
                      title="Comentar"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                    </a>
                    <a
                      href={photo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#8DB600]"
                      title="Compartilhar"
                    >
                      <Send className="w-3.5 h-3.5" />
                    </a>
                  </div>
                  <a
                    href={photo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#8DB600]"
                    title="Ver no Instagram"
                  >
                    <Bookmark className="w-3.5 h-3.5 text-zinc-300" />
                  </a>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
