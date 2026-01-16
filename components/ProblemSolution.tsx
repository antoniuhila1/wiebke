
import React from 'react';
import { ProblemSolutionData } from '../types';
import Section from './Section';
import Icon from './Icon';

const ProblemSolution: React.FC<{ data: ProblemSolutionData }> = ({ data }) => {
  return (
    <Section bg="white">
      <div className="grid lg:grid-cols-2 gap-20 items-center">
        <div>
          <span className="text-accentGold font-ui font-bold tracking-[0.2em] uppercase text-sm mb-4 block">Unsere Mission</span>
          <h2 className="font-heading text-6xl md:text-7xl mb-12 text-primaryDark leading-tight">{data.title}</h2>
          <div className="space-y-12">
            {data.problems.map((problem, i) => (
              <div key={i} className="flex gap-8 group">
                <div className="bg-lightCream p-5 h-fit text-accentBrown shadow-sm border border-accentGold/20 transition-all group-hover:bg-accentGold group-hover:text-white group-hover:-translate-y-1">
                  <Icon name={problem.iconName} size={32} />
                </div>
                <div>
                  <h3 className="font-ui font-bold text-xl mb-2 uppercase tracking-tight text-accentBrown">{problem.title}</h3>
                  <p className="text-secondaryGrey leading-relaxed font-light">{problem.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="bg-lightCream p-10 md:p-14 text-primaryDark relative shadow-xl border border-accentGold/10">
          <div className="absolute top-0 right-0 p-4 opacity-10 text-accentBrown">
             <Icon name="Heart" size={200} />
          </div>
          <h3 className="font-heading text-4xl md:text-5xl mb-8 text-accentBrown">{data.philosophyTitle}</h3>
          <p className="text-secondaryGrey leading-relaxed mb-10 text-lg font-light">
            {data.philosophyText}
          </p>
          <div className="relative group overflow-hidden">
            <div className="absolute inset-0 bg-accentGold/10 group-hover:bg-transparent transition-all duration-700 z-10"></div>
            <img 
              src={data.image} 
              alt="Focused dog training" 
              className="w-full h-80 object-cover transition-all duration-1000 transform group-hover:scale-105"
              onError={(e) => {
                 (e.target as HTMLImageElement).src = "https://i.ibb.co/HDrkH4vC/NEU-Home-Titelbild-oben-1600px-IMG-9275.jpg";
              }}
            />
          </div>
        </div>
      </div>
    </Section>
  );
};

export default ProblemSolution;
