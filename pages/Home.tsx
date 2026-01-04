
import React, { useEffect, useRef, useState } from 'react';
import Hero from '../components/Hero';
import WhatWeDo from '../components/WhatWeDo';
import Services from '../components/Services';
import Vision from '../components/Vision';
import WhyChooseUs from '../components/WhyChooseUs';
import Team from '../components/Team';
import ContactSection from '../components/ContactSection';
import Testimonials from '../components/Testimonials';

const FadeInSection: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isVisible, setVisible] = useState(false);
  const domRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
    });

    const current = domRef.current;
    if (current) {
      observer.observe(current);
    }

    return () => {
      if (current) {
        observer.unobserve(current);
      }
    };
  }, []);

  return (
    <div
      ref={domRef}
      className={`transition-all duration-1000 ease-out transform ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
      }`}
    >
      {children}
    </div>
  );
};

const Home: React.FC = () => {
  return (
    <div className="relative">
      <Hero />
      
      <FadeInSection>
        <WhatWeDo />
      </FadeInSection>

      <FadeInSection>
        <Services />
      </FadeInSection>

      <FadeInSection>
        <Vision />
      </FadeInSection>

      <FadeInSection>
        <WhyChooseUs />
      </FadeInSection>

      <FadeInSection>
        <Team />
      </FadeInSection>

      <FadeInSection>
        <ContactSection />
      </FadeInSection>

      <FadeInSection>
        <Testimonials />
      </FadeInSection>
    </div>
  );
};

export default Home;
