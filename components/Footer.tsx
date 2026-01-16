
import React from 'react';
import Logo from './Logo';

const Footer: React.FC = () => {
  return (
    <footer className="bg-offWhite border-t border-lightCream py-20 px-6 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-16 mb-16">
          <Logo className="h-24 md:h-32" />
          
          <div className="flex flex-wrap justify-center gap-10 text-xs uppercase tracking-widest text-secondaryGrey font-bold font-ui">
            <a href="#" className="hover:text-accentGold transition-colors border-b border-transparent hover:border-accentGold pb-1">Angebote</a>
            <a href="#" className="hover:text-accentGold transition-colors border-b border-transparent hover:border-accentGold pb-1">Über uns</a>
            <a href="#" className="hover:text-accentGold transition-colors border-b border-transparent hover:border-accentGold pb-1">Impressum</a>
            <a href="#" className="hover:text-accentGold transition-colors border-b border-transparent hover:border-accentGold pb-1">Datenschutz</a>
            <a href="#" className="hover:text-accentGold transition-colors border-b border-transparent hover:border-accentGold pb-1">AGB</a>
          </div>
        </div>
        
        <div className="pt-10 border-t border-lightCream flex flex-col md:flex-row justify-between items-center gap-6 text-secondaryGrey/60 text-xs tracking-widest font-ui uppercase">
          <div>© {new Date().getFullYear()} SATKE Hundeschule. Professionelle Ausbildung ohne Leckerli.</div>
          <div className="flex gap-6">
            <span>Kaltenberg / Geltendorf</span>
            <span>•</span>
            <span>München Süd</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
