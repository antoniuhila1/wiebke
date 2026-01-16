
import React from 'react';
import { OfferData } from '../types';
import Section from './Section';
import { CheckCircle } from 'lucide-react';

const SpecialOffer: React.FC<{ data: OfferData }> = ({ data }) => {
  return (
    <Section bg="dark">
      <div className="grid lg:grid-cols-2 gap-20 items-center">
        <div className="order-2 lg:order-1 relative">
          <div className="absolute -inset-4 border-2 border-accentGold translate-x-4 translate-y-4 -z-10 opacity-30"></div>
          <img 
            src={data.image} 
            alt="Dog training success" 
            className="w-full h-[600px] object-cover shadow-2xl grayscale hover:grayscale-0 transition-all duration-1000"
            onError={(e) => {
               (e.target as HTMLImageElement).src = "https://i.ibb.co/DfTQTCN7/freie-Wahl-DSC8407.jpg";
            }}
          />
        </div>
        <div className="order-1 lg:order-2">
          <span className="bg-accentGold text-white px-6 py-2 font-ui font-bold text-xs mb-8 inline-block uppercase tracking-[0.3em]">Limitiertes Angebot</span>
          <h2 className="font-heading text-6xl md:text-8xl mb-8 text-white leading-tight">{data.title}</h2>
          <p className="text-xl mb-12 text-lightCream/80 font-light leading-relaxed">{data.subtitle}</p>
          
          <div className="flex items-baseline gap-6 mb-12">
            <span className="text-7xl md:text-8xl font-ui font-bold text-accentGold">€{data.price}</span>
            <span className="text-2xl line-through text-white/30 font-ui italic">€{data.oldPrice}</span>
          </div>
          
          <ul className="space-y-6 mb-14">
            {data.benefits.map((benefit, i) => (
              <li key={i} className="flex items-start gap-5 text-lg text-white/90">
                <CheckCircle className="text-accentGold shrink-0 mt-1" size={26} />
                <span className="font-light">{benefit}</span>
              </li>
            ))}
          </ul>
          
          <button className="bg-white text-accentBrown hover:bg-accentGold hover:text-white w-full md:w-auto px-16 py-6 font-ui font-bold text-xl uppercase tracking-widest transition-all duration-500 shadow-xl transform hover:-translate-y-1">
            JETZT ANFRAGEN
          </button>
        </div>
      </div>
    </Section>
  );
};

export default SpecialOffer;
