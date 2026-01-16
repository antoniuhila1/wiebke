
import React from 'react';
import { PageContent } from '../types';
import Section from '../components/Section';
import Icon from '../components/Icon';
import FAQ from '../components/FAQ';
import ExpandableText from '../components/ExpandableText';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import { CheckCircle, ArrowRight, ShieldCheck } from 'lucide-react';

const SubpageLanding: React.FC<{ content: PageContent }> = ({ content }) => {
  return (
    <main className="w-full overflow-x-hidden pt-24 bg-offWhite">
      {/* Spacious Centered Hero */}
      <section className="relative h-[80vh] min-h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src={content.hero.image} 
            alt={content.hero.title} 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40 backdrop-blur-[1px]"></div>
        </div>
        
        <div className="relative z-10 max-w-6xl mx-auto px-6 text-center text-white animate-fade-in">
          <span className="text-accentGold font-ui font-bold tracking-[0.3em] uppercase text-sm mb-8 block">
            {content.hero.scriptSubline}
          </span>
          <h1 
            className="font-ui text-4xl md:text-5xl lg:text-7xl uppercase tracking-wider font-bold mb-10 leading-[1.2]"
            style={{ wordSpacing: '0.25em' }}
          >
            {content.hero.title}
          </h1>
          <div className="w-24 h-1 bg-accentGold mx-auto mb-10"></div>
          <p className="text-white/90 text-xl md:text-2xl font-light leading-relaxed max-w-3xl mx-auto mb-12 tracking-wide">
            {content.hero.subtitle}
          </p>
          <button className="bg-accentGold text-white px-12 py-6 font-ui font-bold text-sm uppercase tracking-[0.2em] hover:bg-white hover:text-accentBrown transition-all shadow-2xl">
            {content.hero.primaryCTA}
          </button>
        </div>
      </section>

      {/* Philosophy & Two Phases - Massive Spacing */}
      <Section bg="white" className="py-32 lg:py-48">
        <div className="max-w-4xl mx-auto text-center mb-32">
          <h2 className="font-heading text-6xl md:text-8xl text-accentBrown mb-12 tracking-wide">{content.problemSolution.title}</h2>
          <div className="flex flex-col md:flex-row gap-16 text-left">
            {content.problemSolution.problems.map((p, i) => (
              <div key={i} className="flex-1 space-y-6">
                <div className="flex items-center gap-4 border-b border-accentGold/20 pb-4">
                  <div className="text-accentGold">
                    <Icon name={p.iconName} size={28} />
                  </div>
                  <h3 className="font-ui font-bold text-2xl uppercase text-primaryDark tracking-widest">{p.title}</h3>
                </div>
                <p className="text-secondaryGrey text-lg font-light leading-loose">{p.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-24 items-center">
          <div className="space-y-10">
            <h3 className="font-heading text-5xl text-accentBrown leading-tight tracking-wide">{content.problemSolution.philosophyTitle}</h3>
            <p className="text-secondaryGrey text-xl font-light leading-loose">
              {content.problemSolution.philosophyText}
            </p>
            <div className="bg-lightCream/30 p-10 border-l-4 border-accentGold italic text-secondaryGrey font-light text-lg">
              "Wer die Sprache seines Hundes spricht, braucht keine Bestechung."
            </div>
          </div>
          <div className="relative group">
            <div className="absolute -inset-4 border border-accentGold opacity-20 group-hover:opacity-40 transition-opacity"></div>
            <img 
              src="https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?auto=format&fit=crop&q=80&w=800" 
              className="w-full aspect-[4/5] object-cover shadow-2xl grayscale group-hover:grayscale-0 transition-all duration-1000"
              alt="Training focus"
            />
          </div>
        </div>
      </Section>

      {/* The 5 Signals - Grid with Large Gutters and Images */}
      <Section bg="light" className="py-32 lg:py-48">
        <div className="flex flex-col lg:flex-row gap-20 items-start">
          <div className="lg:w-1/3 sticky top-32">
            <h2 className="font-heading text-6xl md:text-7xl text-accentBrown mb-8 leading-tight tracking-wide">{content.services.title}</h2>
            <p className="text-secondaryGrey text-lg font-light leading-relaxed mb-8">
              Diese Grundpfeiler des formalen Lernens bilden das Fundament für einen verlässlichen Begleiter in jeder Lebenslage.
            </p>
            <div className="hidden lg:block w-32 h-1 bg-accentGold"></div>
          </div>
          
          <div className="lg:w-2/3 grid sm:grid-cols-2 gap-x-12 gap-y-20">
            {content.services.cards.map((card, i) => (
              <div key={i} className="flex flex-col gap-8 group">
                <div className="relative w-full aspect-[4/3] overflow-hidden bg-offWhite shadow-lg">
                  <img 
                    src={card.image} 
                    alt={card.title} 
                    className="w-full h-full object-cover grayscale-0 group-hover:grayscale transition-all duration-700 transform group-hover:scale-110" 
                  />
                  <div className="absolute top-0 left-0 bg-accentGold text-white w-12 h-12 flex items-center justify-center font-ui font-bold text-xl">
                    {i + 1}
                  </div>
                </div>
                <div>
                  <h4 className="font-ui font-bold text-2xl uppercase mb-4 tracking-[0.15em] text-primaryDark border-b border-lightCream pb-3 inline-block">
                    {card.title}
                  </h4>
                  <p className="text-secondaryGrey text-lg font-light leading-relaxed">
                    {card.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Long Text Sections with More Breathable Layout */}
      <ExpandableText sections={content.deepText} />

      {/* Information Sidebar-Style News */}
      <Section bg="white" className="py-32">
        <div className="max-w-4xl mx-auto space-y-20">
          <div className="text-center">
            <h2 className="font-heading text-6xl text-accentBrown mb-4 tracking-wide">Wichtige Informationen</h2>
            <p className="text-accentGold font-ui font-bold uppercase tracking-[0.2em] text-xs">Alles auf einen Blick</p>
          </div>
          <div className="grid md:grid-cols-3 gap-16">
            {content.news?.map((n, i) => (
              <div key={i} className="text-center space-y-6">
                <div className="mx-auto w-16 h-16 rounded-full bg-lightCream flex items-center justify-center text-accentBrown">
                  <Icon name={n.iconName} size={28} />
                </div>
                <h4 className="font-ui font-bold text-sm uppercase tracking-[0.15em]">{n.title}</h4>
                <p className="text-secondaryGrey text-sm font-light leading-loose">{n.text}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* High-Impact Pricing Section */}
      <Section bg="white" className="pb-48">
        <div className="max-w-5xl mx-auto bg-primaryDark text-white overflow-hidden shadow-2xl flex flex-col md:flex-row">
          <div className="md:w-1/2 p-16 md:p-24 flex flex-col justify-center border-b md:border-b-0 md:border-r border-white/10">
            <span className="text-accentGold font-ui font-bold uppercase tracking-[0.3em] text-xs mb-6">Investition</span>
            <h2 className="font-heading text-7xl mb-8 tracking-wide">{content.offer.title}</h2>
            <p className="text-white/60 text-lg font-light leading-relaxed mb-10 tracking-wide">
              {content.offer.subtitle}
            </p>
            <div className="flex items-baseline gap-4">
              <span className="text-7xl font-ui font-bold text-accentGold">€{content.offer.price}</span>
              <span className="text-xl text-white/30 line-through italic font-ui">€{content.offer.oldPrice}</span>
            </div>
          </div>
          <div className="md:w-1/2 p-16 md:p-24 bg-white/5 flex flex-col justify-center">
            <ul className="space-y-6 mb-12">
              {content.offer.benefits.map((b, i) => (
                <li key={i} className="flex items-center gap-4">
                  <ShieldCheck size={20} className="text-accentGold" />
                  <span className="text-lg font-light text-white/90 tracking-wide">{b}</span>
                </li>
              ))}
            </ul>
            <button className="w-full bg-accentGold hover:bg-white hover:text-accentBrown text-white font-ui font-bold py-6 px-10 uppercase tracking-[0.2em] transition-all shadow-xl flex items-center justify-center gap-3">
              JETZT TERMIN BUCHEN <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </Section>

      <FAQ faqs={content.faqs} />
      <Contact />
      <Footer />
    </main>
  );
};

export default SubpageLanding;
