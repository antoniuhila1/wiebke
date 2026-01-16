
import React from 'react';
import { TrustData } from '../types';
import Section from './Section';
import { Quote } from 'lucide-react';

const Trust: React.FC<{ data: TrustData }> = ({ data }) => {
  return (
    <Section bg="light">
      <div className="text-center mb-16">
        <h2 className="font-heading text-5xl md:text-6xl text-accentBrown">{data.title}</h2>
        <div className="w-24 h-1 bg-accentGold mx-auto mt-6"></div>
      </div>
      
      <div className="grid md:grid-cols-3 gap-8">
        {data.testimonials.map((t, i) => (
          <div key={i} className="bg-white p-10 flex flex-col justify-between shadow-sm border-b-4 border-accentGold group hover:shadow-xl transition-all duration-300">
            <div>
              <Quote className="text-accentGold mb-6 opacity-40" size={40} />
              <p className="text-lg italic mb-8 leading-relaxed text-secondaryGrey">
                "{t.text}"
              </p>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-gray-200 overflow-hidden">
                <img src={t.image} alt={t.name} className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition-all duration-500" />
              </div>
              <div>
                <h4 className="font-heading text-3xl text-primaryDark">{t.name}</h4>
                <p className="font-ui text-xs uppercase tracking-widest text-accentGold font-bold mt-1">{t.dog}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
};

export default Trust;
