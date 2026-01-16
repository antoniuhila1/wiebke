
import React from 'react';

type BgType = 'dark' | 'light' | 'accent' | 'white' | 'gold';

interface SectionProps {
  children: React.ReactNode;
  bg: BgType;
  className?: string;
}

const Section: React.FC<SectionProps> = ({ children, bg, className = "" }) => {
  const bgColors = {
    dark: 'bg-accentBrown text-white',
    light: 'bg-lightCream text-primaryDark',
    accent: 'bg-secondaryGrey text-white',
    white: 'bg-white text-primaryDark',
    gold: 'bg-accentGold text-white'
  };

  return (
    <section className={`py-24 px-6 md:px-12 lg:px-24 ${bgColors[bg]} ${className}`}>
      <div className="max-w-7xl mx-auto">
        {children}
      </div>
    </section>
  );
};

export default Section;
