
import React from 'react';
import { PageContent } from '../types';
import Hero from '../components/Hero';
import ProblemSolution from '../components/ProblemSolution';
import Services from '../components/Services';
import News from '../components/News';
import SpecialOffer from '../components/SpecialOffer';
import Trust from '../components/Trust';
import FAQ from '../components/FAQ';
import ExpandableText from '../components/ExpandableText';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

const Landing: React.FC<{ content: PageContent }> = ({ content }) => {
  return (
    <main className="w-full overflow-x-hidden">
      <Hero data={content.hero} />
      <ProblemSolution data={content.problemSolution} />
      <Services data={content.services} />
      {content.news && <News items={content.news} />}
      <ExpandableText sections={content.deepText} />
      <SpecialOffer data={content.offer} />
      <Trust data={content.trust} />
      <FAQ faqs={content.faqs} />
      <Contact />
      <Footer />
    </main>
  );
};

export default Landing;
