
import React from 'react';
import { ServicesData } from '../types';
import Section from './Section';
import Icon from './Icon';

const Services: React.FC<{ data: ServicesData }> = ({ data }) => {
  return (
    <Section bg="light">
      <div className="text-center mb-16">
        <h2 className="font-heading text-5xl md:text-6xl text-accentBrown">{data.title}</h2>
        <div className="w-20 h-1 bg-accentGold mx-auto mt-6"></div>
      </div>
      
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {data.cards.map((service, i) => (
          <div key={i} className="bg-white border border-accentGold/10 p-10 hover:shadow-2xl hover:border-accentGold/30 transition-all duration-500 flex flex-col items-center text-center group">
            <div className="mb-8 text-accentGold transform transition-all duration-500 group-hover:scale-110 group-hover:rotate-3">
              <Icon name={service.iconName} size={56} />
            </div>
            <h3 className="font-ui font-bold text-xl mb-4 uppercase tracking-wider text-primaryDark">{service.title}</h3>
            <p className="text-secondaryGrey font-light leading-relaxed">{service.description}</p>
          </div>
        ))}
      </div>
    </Section>
  );
};

export default Services;
