import React from 'react';

export const HomeSection: React.FC = () => {
  return (
    <section 
      id="home" 
      className="relative w-full min-h-screen bg-[#D5360C] flex flex-col justify-center items-center overflow-hidden select-none pt-16 sm:pt-20"
      style={{ minHeight: '100vh' }}
    >
      
      {/* 1. MASTER RETINA 2K ARTISTIC STAGE */}
      <div className="relative w-full max-w-[1920px] aspect-[16/9] max-h-[calc(100vh-70px)] flex items-center justify-center">
        
        {/* Crystal-Clear 2K High-Definition Poster Artwork */}
        <img 
          src="/assets/gnanesh_hero_retina.png" 
          alt="Gnanesh Gorle - Software Developer Portfolio" 
          className="w-full h-full object-contain pointer-events-none"
        />

      </div>

    </section>
  );
};
