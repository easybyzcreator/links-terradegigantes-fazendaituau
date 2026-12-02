import React from 'react';
import { MAIN_LINKS } from '../data/linksData';
import {
  Globe,
  Calendar,
  Sparkles,
  Sprout,
  Instagram,
  Facebook,
  Youtube,
  MapPin,
  ExternalLink,
  ChevronRight,
} from 'lucide-react';

const TikTokIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.8a8.26 8.26 0 0 0 4.76 1.5v-3.4a4.85 4.85 0 0 1-1-.21Z" />
  </svg>
);

export const LinksList: React.FC = () => {
  const getIcon = (iconName: string) => {
    const className = 'w-5 h-5';
    switch (iconName) {
      case 'Globe':
        return <Globe className={className} />;
      case 'Calendar':
        return <Calendar className={className} />;
      case 'Sparkles':
        return <Sparkles className={className} />;
      case 'Sprout':
        return <Sprout className={className} />;
      case 'Instagram':
        return <Instagram className={className} />;
      case 'Youtube':
        return <Youtube className={className} />;
      case 'TikTok':
        return <TikTokIcon className={className} />;
      case 'Facebook':
        return <Facebook className={className} />;
      case 'MapPin':
        return <MapPin className={className} />;
      default:
        return <ExternalLink className={className} />;
    }
  };

  const getTagColorClasses = (color?: string) => {
    switch (color) {
      case 'lime':
        return 'bg-[#8DB600] text-[#111827] font-black border border-[#8DB600]';
      case 'forest':
        return 'bg-[#2D5A27]/12 text-[#2D5A27] font-extrabold border border-[#2D5A27]/30';
      case 'emerald':
        return 'bg-emerald-100 text-emerald-800 font-extrabold border border-emerald-300';
      case 'slate':
        return 'bg-[#111827]/10 text-[#111827] font-extrabold border border-[#111827]/20';
      default:
        return 'bg-zinc-100 text-zinc-800 font-bold border border-zinc-300';
    }
  };

  return (
    <section className="w-full max-w-md px-3 my-6 space-y-2.5">
      <div className="flex items-center justify-between px-1 mb-1">
        <h2 className="text-xs font-black uppercase tracking-wider text-[#2D5A27] flex items-center gap-1.5 font-['Plus_Jakarta_Sans',sans-serif]">
          <span>TODOS OS LINKS OFICIAIS</span>
        </h2>
      </div>

      {MAIN_LINKS.map((link) => (
        <a
          key={link.id}
          id={`main-link-${link.id}`}
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full rounded-2xl p-3.5 sm:p-4 bg-white border border-[#8DB600]/80 hover:border-[#2D5A27] shadow-xs hover:shadow-md transition-all duration-200 group flex items-center justify-between gap-3 relative overflow-hidden block hover:-translate-y-0.5"
        >
          {/* Left Icon */}
          <div className="flex items-center gap-3 min-w-0">
            <div
              className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors duration-200 ${
                link.highlight
                  ? 'bg-[#2D5A27] text-[#8DB600] group-hover:bg-[#8DB600] group-hover:text-[#111827]'
                  : 'bg-[#F4F7F1] text-[#2D5A27] border border-[#2D5A27]/15 group-hover:bg-[#8DB600] group-hover:text-[#111827] group-hover:border-[#8DB600]'
              }`}
            >
              {getIcon(link.iconName)}
            </div>

            <div className="text-left min-w-0">
              <div className="flex items-center gap-2 mb-0.5 flex-wrap">
                <h3 className="text-sm font-extrabold text-[#111827] group-hover:text-[#2D5A27] transition-colors font-['Plus_Jakarta_Sans',sans-serif] leading-tight">
                  {link.title}
                </h3>
                {link.tag && (
                  <span
                    className={`text-[9px] uppercase tracking-wider px-1.5 py-0.5 rounded-md ${getTagColorClasses(
                      link.tagColor
                    )} flex-shrink-0`}
                  >
                    {link.tag}
                  </span>
                )}
              </div>
              {link.subtitle && (
                <p className="text-[11px] sm:text-xs text-zinc-500 font-medium leading-relaxed line-clamp-2 group-hover:text-zinc-700">
                  {link.subtitle}
                </p>
              )}
            </div>
          </div>

          {/* Right Chevron / Arrow */}
          <div className="w-8 h-8 rounded-full bg-[#F4F7F1] border border-zinc-200 group-hover:bg-[#8DB600] group-hover:text-[#111827] group-hover:border-[#8DB600] text-[#2D5A27] flex items-center justify-center flex-shrink-0 transition-all duration-200">
            <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </div>
        </a>
      ))}
    </section>
  );
};
