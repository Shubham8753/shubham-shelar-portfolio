import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from '@studio-freight/lenis';
import Hero from './components/Hero';
import Navigation from './components/Navigation';
import About from './sections/About';
import Work from './sections/Work';
import Skills from './sections/Skills';
import Services from './sections/Services';
import Contact from './sections/Contact';
import WhyWorkWithMe from './sections/WhyWorkWithMe';
import Achievements from './sections/Achievements';
import Community from './sections/Community';
import Testimonials from './sections/Testimonials';
import FinalCTA from './sections/FinalCTA';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';

gsap.registerPlugin(ScrollTrigger);

function App() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const lenis = new Lenis();
    lenis.on('scroll', ScrollTrigger.update); // keep ScrollTrigger in step with Lenis
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="bg-stone-50 text-stone-950">
      <CustomCursor />
      <Navigation />
      <main>
        <Hero />
        <About />
        <Work />
        <Skills />
        <Services />
        <WhyWorkWithMe />
        <Achievements />
        <Community />
        <Testimonials />
        <Contact />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}

export default App;
