"use client";

import { useState } from 'react';
import { Provider } from 'react-redux';
import { createPortfolioStore } from '@/store';
import Preloader from '@/components/Preloader';
import NavbarDemo from '@/components/resizable-navbar-demo';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Expertise from '@/components/Expertise';
import Experience from '@/components/Experience';
import Skills from '@/components/Skills';
import Projects from '@/components/Projects';
import Certifications from '@/components/Certifications';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function HomePortfolio({ initialPortfolioData }) {
  const [portfolioStore] = useState(() => createPortfolioStore(initialPortfolioData));

  return (
    <Provider store={portfolioStore}>
      <main>
        <Preloader />
        <NavbarDemo />
        <Hero />
        <About />
        <Expertise />
        <Experience />
        <Skills />
        <Projects />
        <Certifications />
        <Contact />
        <Footer />
      </main>
    </Provider>
  );
}
