import React from 'react';
import Header from '../components/Global/Header';
import Footer from '../components/Global/Footer';
import HeroSection from '../components/Home/HeroSection';
import FeaturesSection from '../components/Home/FeaturesSection';
import PlansComparison from '../components/Home/PlansComparison';
import { Downloads } from '../components/Home/Downloads';
import { Faq } from '../components/Home/Faq';
import Contact from '../components/Home/Contact';
import RoadmapSection from '../components/Home/RoadmapSection';

const Home: React.FC = () => {
  return (
    <>
      <Header />        {/* Header dentro do LanguageProvider */}
      <HeroSection />
      <FeaturesSection />
      <PlansComparison />
      <RoadmapSection />
      <Downloads />
      <Faq />
      <Contact />
      <Footer />        {/* Footer dentro do LanguageProvider */}
    </>
  );
};

export default Home;
