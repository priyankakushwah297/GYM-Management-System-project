import React from 'react';
import HeroSection from './HeroSection';
import AboutSection from './AboutSection';
import ServicesSection from './ServicesSection';
import GallerySection from './GallerySection';
import TestimonialsSection from './TestimonialsSection';

const HomePage = ({ onJoinClick }) => {
  return (
    <>
      <HeroSection onJoinClick={onJoinClick} />

      <AboutSection />

      <ServicesSection />

      <GallerySection />

      <TestimonialsSection />
    </>
  );
};

export default HomePage;
