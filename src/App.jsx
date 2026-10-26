import React from 'react';
import HeroContent from './components/HeroContent';
import PhoneDeck from './components/PhoneDeck';

export default function App() {
  return (
    <div className="min-h-screen lg:h-screen w-full bg-[#EBEBF0] text-[#1E232A] flex flex-col justify-between items-center overflow-y-auto lg:overflow-hidden relative">
      {/* Paper Grain Overlay Texture */}
      <div className="grain-overlay" />

      {/* Background Subtle Gradient & Grid Texture */}
      <div className="absolute inset-0 bg-[radial-gradient(#CBD5E1_1px,transparent_1px)] [background-size:28px_28px] opacity-30 pointer-events-none" />

      {/* Desktop Full-Bleed 3D Phone Deck Canvas (Desktop Only) */}
      <div className="hidden lg:flex absolute inset-0 w-full h-full items-center justify-end z-10 overflow-hidden">
        <div className="w-[68%] xl:w-[65%] h-full flex items-center justify-center">
          <PhoneDeck showGlow={true} />
        </div>
      </div>

      {/* Main Responsive Container */}
      <main className="w-full max-w-7xl mx-auto px-6 sm:px-10 flex flex-col lg:flex-row items-center justify-start lg:justify-between h-auto lg:h-full z-20 py-8 lg:py-0">
        {/* Hero Content: Top on Mobile, Left Column on Desktop */}
        <div className="w-full lg:w-[45%] flex justify-start items-center">
          <HeroContent />
        </div>

        {/* Mobile Phone Deck Showcase: Below Text on Mobile */}
        <div className="w-full lg:hidden flex justify-center items-center mt-4 mb-8">
          <PhoneDeck showGlow={false} />
        </div>
      </main>
    </div>
  );
}
