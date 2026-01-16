
export interface HeroData {
  title: string;
  subtitle: string;
  scriptSubline: string;
  primaryCTA: string;
  secondaryCTA: string;
  image: string;
}

export interface ProblemItem {
  title: string;
  description: string;
  iconName: string;
}

export interface ProblemSolutionData {
  title: string;
  problems: ProblemItem[];
  philosophyTitle: string;
  philosophyText: string;
  image: string;
}

export interface ServiceCard {
  title: string;
  description: string;
  iconName: string;
  image?: string;
}

export interface ServicesData {
  title: string;
  cards: ServiceCard[];
}

export interface OfferData {
  title: string;
  subtitle: string;
  price: string;
  oldPrice: string;
  benefits: string[];
  image: string;
}

export interface Testimonial {
  name: string;
  text: string;
  dog: string;
  image: string;
}

export interface TrustData {
  title: string;
  testimonials: Testimonial[];
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface LongTextSection {
  title: string;
  content: string[];
}

export interface NewsItem {
  title: string;
  text: string;
  iconName: string;
}

export interface PageContent {
  id: string;
  hero: HeroData;
  problemSolution: ProblemSolutionData;
  services: ServicesData;
  news?: NewsItem[];
  offer: OfferData;
  trust: TrustData;
  faqs: FAQItem[];
  deepText: LongTextSection[];
}

export type PageRegistry = Record<string, PageContent>;
