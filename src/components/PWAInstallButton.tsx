import React, { useState } from 'react';
import { Download, Share, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

export const PWAInstallButton: React.FC = () => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  if (isInstallable) {
    return (
      <button
        id="btn-pwa-install"
        onClick={install}
        className="flex items-center gap-1.5 text-[11px] font-black text-[#111827] bg-[#8DB600] hover:bg-[#9ec900] px-3 py-1.5 rounded-full transition-all duration-200 cursor-pointer shadow-md"
        title="Instalar aplicativo Terra de Gigantes, Fazenda Ituaú"
      >
        <Download className="w-3.5 h-3.5" />
        <span>Instalar App</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          id="btn-pwa-install-ios"
          onClick={() => setShowIOSGuide(true)}
          className="flex items-center gap-1.5 text-[11px] font-black text-[#111827] bg-[#8DB600] hover:bg-[#9ec900] px-3 py-1.5 rounded-full transition-all duration-200 cursor-pointer shadow-md"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Instalar App</span>
        </button>

        {showIOSGuide && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4">
            <div className="w-full max-w-sm rounded-3xl bg-white border border-zinc-200 p-6 shadow-2xl text-left relative">
              <button
                onClick={() => setShowIOSGuide(false)}
                className="absolute top-4 right-4 p-1.5 rounded-full bg-zinc-100 text-zinc-600 hover:text-[#111827] cursor-pointer"
                aria-label="Fechar"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="flex items-center gap-3 mb-3">
                <img
                  src="/pwa-192x192.png"
                  alt="Terra de Gigantes, Fazenda Ituaú"
                  className="w-12 h-12 rounded-2xl border border-[#2D5A27]/20 shadow-xs"
                />
                <div>
                  <h3 className="text-base font-extrabold text-[#111827]">
                    Instalar no iPhone / iPad
                  </h3>
                  <p className="text-[11px] font-semibold text-[#2D5A27]">
                    Terra de Gigantes, Fazenda Ituaú
                  </p>
                </div>
              </div>
              <p className="text-xs text-zinc-700 leading-relaxed space-y-1.5">
                <span className="block">
                  1. Toque no botão <strong className="inline-flex items-center gap-1 text-[#2D5A27]"><Share className="w-3.5 h-3.5" /> Compartilhar</strong> na barra do Safari.
                </span>
                <span className="block">
                  2. Role para baixo e toque em <strong className="text-[#111827]">Adicionar à Tela de Início</strong>.
                </span>
              </p>
              <button
                onClick={() => setShowIOSGuide(false)}
                className="mt-5 w-full rounded-xl bg-[#2D5A27] hover:bg-[#23471e] py-2.5 text-xs font-extrabold uppercase tracking-wider text-white transition-colors cursor-pointer"
              >
                Entendi
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
};
