import React from 'react';
import { BRAND_INFO } from '../data/linksData';

export const FooterEBC: React.FC = () => {
  return (
    <footer className="w-full max-w-md px-4 pt-6 pb-12 text-center flex flex-col items-center justify-center">
      {/* Brand Copyright Notice */}
      <p className="text-[11px] text-[#2D5A27] font-bold mb-1">
        {BRAND_INFO.fullName}
      </p>
      <p className="text-[10px] text-slate-500 mb-14 font-medium max-w-xs leading-relaxed">
        {BRAND_INFO.address}
        <br />
        © {new Date().getFullYear()} Todos os direitos reservados.
      </p>

      {/* Developer Signature in brand dark green */}
      <div className="flex flex-col items-center justify-center space-y-2.5">
        <span className="text-[10px] sm:text-[11px] font-extrabold uppercase tracking-[0.25em] text-[#2D5A27]">
          DESENVOLVIDO POR
        </span>

        <a
          id="footer-ebc-logo-link"
          href={BRAND_INFO.ebcUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center justify-center p-2 rounded-2xl hover:bg-[#2D5A27]/5 transition-all duration-200"
          title="Desenvolvido por Easy Byz Creator"
        >
          <img
            src={BRAND_INFO.ebcLogoUrl}
            alt="Easy Byz Creator"
            className="h-24 sm:h-28 w-auto object-contain opacity-95 group-hover:opacity-100 group-hover:scale-105 transition-all duration-300"
          />
        </a>
      </div>
    </footer>
  );
};
