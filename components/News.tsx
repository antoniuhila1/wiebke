
import React from 'react';
import { NewsItem } from '../types';
import Section from './Section';
import Icon from './Icon';

interface NewsProps {
  items: NewsItem[];
}

const News: React.FC<NewsProps> = ({ items }) => {
  if (!items || items.length === 0) return null;

  return (
    <Section bg="white" className="!pt-12 !pb-24">
      <div className="text-center mb-16">
        <h2 className="font-heading text-5xl md:text-6xl text-accentBrown">Informationen</h2>
        <div className="w-16 h-0.5 bg-accentGold/40 mx-auto mt-4"></div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {items.map((item, i) => (
          <div 
            key={i} 
            className="group relative bg-offWhite p-8 border-l-4 border-accentGold hover:bg-white hover:shadow-xl transition-all duration-500 flex flex-col h-full"
          >
            <div className="text-accentGold mb-6 transform transition-transform group-hover:scale-110 duration-500">
              <Icon name={item.iconName} size={32} />
            </div>
            <h3 className="font-ui font-bold text-lg mb-4 uppercase tracking-tight text-primaryDark leading-snug">
              {item.title}
            </h3>
            <p className="text-secondaryGrey font-light text-sm leading-relaxed flex-grow">
              {item.text}
            </p>
          </div>
        ))}
      </div>
    </Section>
  );
};

export default News;
