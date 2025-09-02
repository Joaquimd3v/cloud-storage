import React from 'react';
import Header from '../components/Global/Header';
import Hero from '../components/Pricing/Hero'
import Plans from '../components/Pricing/Plans'
import ComparisionTable from '../components/Pricing/ComparisonTable'
import Testimonials from '../components/Pricing/Testimonials'

const Pricing: React.FC = () => {
  return (
    <>
      <Header />
      <Hero />
      <Plans/>
      <ComparisionTable/>
      <Testimonials/>

    </>
  );
};

export default Pricing;
