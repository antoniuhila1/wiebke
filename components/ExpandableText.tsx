
import React, { useState } from 'react';
import { LongTextSection } from '../types';
import Section from './Section';
import { ChevronDown, ChevronUp } from 'lucide-react';

const ExpandableText: React.FC<{ sections: LongTextSection[] }> = ({ sections }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  if (!sections || sections.length === 0) return null;

  return (
    <Section bg="light" className="relative">
      <div className={`transition-all duration-700 overflow-hidden ${isExpanded ? 'max-h-[3000px]' : 'max-h-[400px]'}`}>
        <div className="grid md:grid-cols-2 gap-12">
          {sections.map((section, i) => (
            <div key={i}>
              <h3 className="font-heading text-4xl mb-6 border-b-2 border-accentGold inline-block pb-2 text-accentBrown">{section.title}</h3>
              {section.content.map((para, pi) => (
                <p key={pi} className="text-secondaryGrey mb-4 leading-relaxed font-light">
                  {para}
                </p>
              ))}
            </div>
          ))}
        </div>
        {!isExpanded && <div className="absolute bottom-0 left-0 w-full h-40 bg-gradient-to-t from-lightCream to-transparent pointer-events-none"></div>}
      </div>

      <div className="text-center mt-12 relative z-10">
        <button 
          onClick={() => setIsExpanded(!isExpanded)}
          className="flex items-center gap-2 mx-auto font-ui text-xs uppercase tracking-[0.3em] text-accentGold hover:text-primaryDark font-bold transition-colors group"
        >
          {isExpanded ? 'Weniger lesen' : 'Wer mehr lesen möchte...'}
          {isExpanded ? <ChevronUp className="group-hover:-translate-y-1 transition-transform" /> : <ChevronDown className="group-hover:translate-y-1 transition-transform" />}
        </button>
      </div>
    </Section>
  );
};

export default ExpandableText;
