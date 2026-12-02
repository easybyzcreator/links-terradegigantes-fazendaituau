import React, { useState } from 'react';
import { HeaderBio } from './components/HeaderBio';
import { InteractiveQuizBanner } from './components/InteractiveQuizBanner';
import { HighlightCards } from './components/HighlightCards';
import { BookCard } from './components/BookCard';
import { WhatsAppCard } from './components/WhatsAppCard';
import { LinksList } from './components/LinksList';
import { PhotoStrip } from './components/PhotoStrip';
import { AboutModal } from './components/AboutModal';
import { TeamModal } from './components/TeamModal';
import { FooterEBC } from './components/FooterEBC';
import { OfflineIndicator } from './components/OfflineIndicator';

export default function App() {
  const [isAboutOpen, setIsAboutOpen] = useState(false);
  const [isMissionOpen, setIsMissionOpen] = useState(false);
  const [selectedWhatsAppOption, setSelectedWhatsAppOption] = useState<string>('instagram');

  const handleSelectWhatsAppFromQuiz = (optionKey: string) => {
    setSelectedWhatsAppOption(optionKey);
    const element = document.getElementById('whatsapp-contact-card');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#EEF2EB] text-[#111827] flex justify-center items-start py-0 md:py-8 lg:py-12 selection:bg-[#8DB600] selection:text-[#111827] font-['Plus_Jakarta_Sans',sans-serif] relative">
      {/* Background ambient lighting */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-96 bg-gradient-to-b from-[#2D5A27]/15 via-[#8DB600]/8 to-transparent blur-3xl pointer-events-none -z-10" />

      {/* Main Centered Mobile Device/Card Container */}
      <main className="w-full max-w-md min-h-screen md:min-h-0 bg-[#FAFAFA] border-0 md:border md:border-[#2D5A27]/20 md:rounded-[36px] md:shadow-[0_20px_50px_rgba(17,24,39,0.12)] flex flex-col items-center pb-5 pt-5 px-2 sm:px-4 relative z-10 overflow-hidden">
        {/* Header & Bio */}
        <HeaderBio
          onOpenAbout={() => setIsAboutOpen(true)}
          onOpenMission={() => setIsMissionOpen(true)}
        />

        {/* Interactive Helper Banner */}
        <InteractiveQuizBanner onSelectWhatsApp={handleSelectWhatsAppFromQuiz} />

        {/* Highlight Poster Cards */}
        <HighlightCards />

        {/* Featured Card */}
        <BookCard />

        {/* All Official Links List */}
        <LinksList />

        {/* WhatsApp Service Card */}
        <WhatsAppCard initialOptionId={selectedWhatsAppOption} />

        {/* Photo Gallery Moments Strip */}
        <PhotoStrip />

        {/* Footer with Easy Byz Creator Logo */}
        <FooterEBC />

        {/* About Modal */}
        <AboutModal isOpen={isAboutOpen} onClose={() => setIsAboutOpen(false)} />

        {/* Mission / Pedagogical Modal */}
        <TeamModal isOpen={isMissionOpen} onClose={() => setIsMissionOpen(false)} />
      </main>

      {/* PWA Offline Status Indicator */}
      <OfflineIndicator />
    </div>
  );
}
