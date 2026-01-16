
import React, { useState } from 'react';
import { FAQItem } from '../types';
import Section from './Section';
import { Plus, Minus } from 'lucide-react';

const FAQ: React.FC<{ faqs: FAQItem[] }> = ({ faqs }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  if (!faqs || faqs.length === 0) return null;

  return (
    <Section bg="gold">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-white/80 font-ui font-bold tracking-[0.2em] uppercase text-xs mb-4 block">Häufige Fragen</span>
          <h2 className="font-heading text-5xl md:text-6xl text-white">Fragen & Antworten</h2>
          <div className="w-20 h-1 bg-white mx-auto mt-6"></div>
        </div>

        <div className="space-y-6">
          {faqs.map((faq, i) => (
            <div 
              key={i} 
              className={`border-b border-white/20 transition-all duration-300 ${openIndex === i ? 'bg-white/5' : ''}`}
            >
              <button 
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex justify-between items-center py-8 text-left group"
              >
                <span className={`font-ui text-lg md:text-xl font-bold uppercase tracking-widest text-white transition-opacity ${openIndex === i ? 'opacity-100' : 'opacity-90 group-hover:opacity-100'}`}>
                  {faq.question}
                </span>
                <div className={`shrink-0 ml-4 transition-transform duration-300 ${openIndex === i ? 'rotate-180' : ''}`}>
                  {openIndex === i ? 
                    <Minus className="text-white" size={24} /> : 
                    <Plus className="text-white opacity-60" size={24} />
                  }
                </div>
              </button>
              <div 
                className={`overflow-hidden transition-all duration-500 ease-in-out ${openIndex === i ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}
              >
                <div className="pb-8 text-white/90 leading-relaxed font-body text-lg max-w-3xl">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
};

export default FAQ;
