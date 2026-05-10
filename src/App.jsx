import React, { useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import WhyChooseUs from './components/WhyChooseUs';
import Testimonials from './components/Testimonials';
import Pricing from './components/Pricing';
import Contact from './components/Contact';
import Footer from './components/Footer';

gsap.registerPlugin(ScrollTrigger);

const LoadingScreen = () => {
  return (
    <div id="loader" className="fixed inset-0 bg-black z-[100] flex flex-col items-center justify-center">
      <h2 className="text-4xl font-display font-extrabold tracking-tighter animate-pulse">
        GETFIT<span className="text-primary">WITHMANSI</span>
      </h2>
      <div className="w-48 h-1 bg-white/10 mt-4 rounded-full overflow-hidden">
        <div className="h-full bg-primary animate-progress origin-left"></div>
      </div>
    </div>
  );
};

function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Initial loading simulation
    setTimeout(() => {
      gsap.to('#loader', {
        opacity: 0,
        duration: 0.8,
        onComplete: () => setIsLoading(false)
      });
    }, 2000);

    // Scroll Animations
    const sections = document.querySelectorAll('section');
    sections.forEach((section) => {
      gsap.fromTo(section, 
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            toggleActions: 'play none none none'
          }
        }
      );
    });
  }, [isLoading]);

  return (
    <div className="relative">
      {isLoading && <LoadingScreen />}
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <WhyChooseUs />
        <Testimonials />
        <Pricing />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
