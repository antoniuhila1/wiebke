
import React from 'react';
import Section from './Section';
import { Mail, Phone, MapPin, Calendar } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <Section bg="white">
      <div className="grid lg:grid-cols-2 gap-20">
        <div>
          <span className="text-accentGold font-ui font-bold tracking-[0.2em] uppercase text-sm mb-4 block">Kontakt</span>
          <h2 className="font-heading text-5xl md:text-6xl mb-10 text-primaryDark leading-tight">Ihr Weg zum entspannten Zusammenleben</h2>
          <p className="text-secondaryGrey text-lg mb-14 font-light leading-relaxed max-w-lg">
            Wir sind für Sie da – 365 Tage im Jahr. Erzählen Sie uns von Ihrem Hund und Ihren Zielen. Wir freuen uns auf Sie!
          </p>
          
          <div className="space-y-10">
            <div className="flex items-center gap-8">
              <div className="bg-lightCream p-5 text-accentBrown shadow-sm">
                <MapPin size={28} />
              </div>
              <div>
                <p className="text-xs text-accentGold uppercase tracking-widest font-bold mb-1">Standort</p>
                <p className="text-xl font-medium text-primaryDark">Schönauer Ring 24a, Geltendorf</p>
              </div>
            </div>
            <div className="flex items-center gap-8">
              <div className="bg-lightCream p-5 text-accentBrown shadow-sm">
                <Phone size={28} />
              </div>
              <div>
                <p className="text-xs text-accentGold uppercase tracking-widest font-bold mb-1">Telefon</p>
                <p className="text-xl font-medium text-primaryDark font-ui">08193 / 99 95 03</p>
              </div>
            </div>
            <div className="flex items-center gap-8">
              <div className="bg-lightCream p-5 text-accentBrown shadow-sm">
                <Calendar size={28} />
              </div>
              <div>
                <p className="text-xs text-accentGold uppercase tracking-widest font-bold mb-1">Verfügbarkeit</p>
                <p className="text-xl font-medium text-primaryDark">Täglich (auch Feiertage)</p>
              </div>
            </div>
          </div>
        </div>
        
        <form className="bg-lightCream/30 p-10 md:p-14 border border-lightCream shadow-sm space-y-8" onSubmit={(e) => e.preventDefault()}>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-3">
              <label className="text-xs uppercase tracking-widest text-accentBrown font-bold">Ihr Name</label>
              <input type="text" className="w-full bg-white border border-lightCream px-5 py-4 focus:border-accentGold outline-none transition-all text-primaryDark" placeholder="Max Mustermann" />
            </div>
            <div className="space-y-3">
              <label className="text-xs uppercase tracking-widest text-accentBrown font-bold">E-Mail Adresse</label>
              <input type="email" className="w-full bg-white border border-lightCream px-5 py-4 focus:border-accentGold outline-none transition-all text-primaryDark" placeholder="max@beispiel.de" />
            </div>
          </div>
          <div className="space-y-3">
            <label className="text-xs uppercase tracking-widest text-accentBrown font-bold">Hunderasse & Alter</label>
            <input type="text" className="w-full bg-white border border-lightCream px-5 py-4 focus:border-accentGold outline-none transition-all text-primaryDark" placeholder="z.B. Labrador, 2 Jahre" />
          </div>
          <div className="space-y-3">
            <label className="text-xs uppercase tracking-widest text-accentBrown font-bold">Wie können wir helfen?</label>
            <textarea className="w-full bg-white border border-lightCream px-5 py-12 focus:border-accentGold outline-none transition-all resize-none text-primaryDark" placeholder="Ihre Nachricht an uns..."></textarea>
          </div>
          <button className="bg-accentGold hover:bg-accentBrown text-white w-full py-6 font-ui font-bold text-xl uppercase tracking-widest transition-all shadow-md">
            NACHRICHT ABSENDEN
          </button>
        </form>
      </div>
    </Section>
  );
};

export default Contact;
