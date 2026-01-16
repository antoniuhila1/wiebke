
import React from 'react';
import { HeroData } from '../types';

const Hero: React.FC<{ data: HeroData }> = ({ data }) => {
  return (
    <div className="relative h-screen min-h-[700px] flex flex-col justify-end items-center bg-white overflow-hidden">
      {/* Brighter Background Image */}
      <div className="absolute inset-0 overflow-hidden">
        <img 
          src="https://i.ibb.co/VW39Tfq6/NEU-Home-Titelbild-oben-1600px-IMG-9275.jpg" 
          alt="Markus Satke Hundetraining" 
          className="w-full h-full object-cover filter brightness-105"
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.src = data.image; 
          }}
        />
        {/* Subtle darkening overlay for text contrast instead of section-fade */}
        <div className="absolute inset-0 bg-black/5"></div>
      </div>
      
      {/* Content Section */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 pb-24 flex flex-col items-center text-center">
        {/* Text Container with light background for readability */}
        <div className="bg-white/40 backdrop-blur-[2px] p-8 md:p-12 rounded-[40px] shadow-2xl shadow-accentBrown/5 border border-white/20 animate-fade-in-up w-full max-w-5xl">
          <div className="mb-4">
            <h2 className="script-font text-7xl md:text-[10rem] text-accentBrown leading-[0.7] drop-shadow-sm py-4">
              {data.scriptSubline}
            </h2>
            <p className="font-ui uppercase tracking-[0.4em] text-xs md:text-base text-accentGold font-bold mt-4">
              SATKE HUNDESCHULE
            </p>
          </div>
          
          <div className="mt-8 max-w-3xl mx-auto">
            <h1 className="font-ui text-2xl md:text-4xl uppercase tracking-widest text-primaryDark font-bold mb-6 leading-tight">
              {data.title}
            </h1>
            <p className="text-secondaryGrey text-lg md:text-xl font-light leading-relaxed max-w-2xl mx-auto">
              {data.subtitle}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
