
import React, { useState, useEffect } from 'react';
import { PAGES } from './content/pages';
import Landing from './pages/Landing';
import SubpageLanding from './pages/SubpageLanding';
import Logo from './components/Logo';
import { Phone, Mail, Instagram } from 'lucide-react';

const App: React.FC = () => {
  const [activePageId, setActivePageId] = useState<string>('home');

  const activeContent = PAGES[activePageId];

  // Scroll to top when page changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [activePageId]);

  return (
    <div className="min-h-screen bg-offWhite relative font-body">
      {/* Navigation - Black & Transparent with Original Logo Color */}
      <nav className="fixed top-0 left-0 w-full z-50 bg-black/70 backdrop-blur-lg border-b border-white/10 h-24 px-6 md:px-12 flex items-center justify-between shadow-2xl">
        {/* Logo Section */}
        <button onClick={() => setActivePageId('home')} className="flex-shrink-0 transition-opacity hover:opacity-80 outline-none">
          <Logo className="h-14 md:h-18" />
        </button>
        
        {/* Centered Navigation Links */}
        <div className="hidden lg:flex items-center justify-center flex-grow gap-10">
          {[
            { label: 'HOME', id: 'home' },
            { label: 'MÜNCHEN', id: 'welpen' },
            { label: 'ANGEBOTE', id: 'home' },
            { label: 'PREISE', id: 'home' },
            { label: 'KONTAKT', id: 'home' }
          ].map((item, idx) => (
            <button 
              key={idx}
              onClick={() => setActivePageId(item.id)}
              className={`font-ui uppercase tracking-widest text-[14px] font-bold nav-link transition-colors ${activePageId === item.id ? 'text-accentGold' : 'text-white hover:text-accentGold'}`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Action Button */}
        <div className="hidden md:block">
           <button className="bg-accentGold hover:bg-white hover:text-accentBrown text-white font-ui font-bold py-3 px-6 rounded-none transition-all uppercase text-xs tracking-widest shadow-lg">
             Termin buchen
           </button>
        </div>
      </nav>

      {/* Floating Side Icons */}
      <div className="fixed right-0 top-1/2 -translate-y-1/2 z-[60] flex flex-col gap-1">
        <a 
          href="https://www.instagram.com/hundehotel_und_schule_satke/?hl=de#" 
          target="_blank" 
          rel="noopener noreferrer"
          className="bg-accentGold hover:bg-accentBrown p-4 text-white transition-all rounded-l-md shadow-lg transform hover:-translate-x-1"
        >
          <Instagram size={22} />
        </a>
        <button className="bg-accentBrown hover:bg-primaryDark p-4 text-white transition-all rounded-l-md shadow-lg transform hover:-translate-x-1">
          <Phone size={22} />
        </button>
        <button className="bg-secondaryGrey hover:bg-primaryDark p-4 text-white transition-all rounded-l-md shadow-lg transform hover:-translate-x-1">
          <Mail size={22} />
        </button>
      </div>

      {/* Conditional Page Rendering */}
      {activePageId === 'home' ? (
        <Landing content={activeContent} />
      ) : (
        <SubpageLanding content={activeContent} />
      )}

      {/* Page Switcher for Demo */}
      <div className="fixed bottom-4 left-4 z-[60] bg-white/80 p-1 rounded-md shadow-md border border-lightCream flex gap-2">
        <button 
          onClick={() => setActivePageId('home')} 
          className={`px-3 py-1 text-[10px] font-bold transition-colors ${activePageId === 'home' ? 'text-accentGold border-b-2 border-accentGold' : 'text-gray-400'}`}
        >
          STARTSEITE
        </button>
        <button 
          onClick={() => setActivePageId('welpen')} 
          className={`px-3 py-1 text-[10px] font-bold transition-colors ${activePageId === 'welpen' ? 'text-accentGold border-b-2 border-accentGold' : 'text-gray-400'}`}
        >
          SEITE 1 (MÜNCHEN)
        </button>
      </div>
    </div>
  );
};

export default App;
