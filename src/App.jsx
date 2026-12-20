import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Header from './components/Header';
import Home from './components/Home';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Credentials from './components/Credentials';
import Experience from './components/Experience';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { usePrefersReducedMotion } from './utils/webgl';
import './App.css';

gsap.registerPlugin(ScrollTrigger);

const SECTION_IDS = [
  'home',
  'about',
  'skills',
  'projects',
  'credentials',
  'experience',
  'contact',
];

export default function App() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [activeSection, setActiveSection] = useState('home');
  const mainRef = useRef(null);

  useEffect(() => {
    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(Boolean);
    if (elements.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-32% 0px -48% 0px',
        threshold: 0.02,
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (prefersReducedMotion || !mainRef.current) return undefined;

    const ctx = gsap.context(() => {
      const blocks = gsap.utils.toArray('.gsap-reveal');
      blocks.forEach((block) => {
        gsap.from(block, {
          y: 28,
          opacity: 0,
          duration: 0.75,
          ease: 'power3.out',
          immediateRender: false,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: block,
            start: 'top 86%',
            once: true,
          },
        });
      });
    }, mainRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <div className="editorial-app">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Header activeSection={activeSection} />

      <main id="main-content" ref={mainRef}>
        <section id="home" aria-label="Hero">
          <Home />
        </section>

        <section id="about" className="gsap-reveal" aria-label="About and Developer ID Card">
          <About />
        </section>

        <section id="skills" className="gsap-reveal" aria-label="Periodic Table of Skills">
          <Skills />
        </section>

        <section id="projects" className="gsap-reveal" aria-label="Projects">
          <Projects />
        </section>

        <section id="credentials" className="gsap-reveal" aria-label="Certifications and Achievements">
          <Credentials />
        </section>

        <section id="experience" className="gsap-reveal" aria-label="Experience and Education">
          <Experience />
        </section>

        <section id="contact" className="gsap-reveal" aria-label="Contact">
          <Contact />
        </section>
      </main>

      <Footer />
    </div>
  );
}
