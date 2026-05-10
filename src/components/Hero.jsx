import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const Hero = () => {
  const heroRef = useRef(null);
  const textRef = useRef(null);
  const imgRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
    
    tl.fromTo(textRef.current.children, 
      { y: 50, opacity: 0 }, 
      { y: 0, opacity: 1, duration: 1, stagger: 0.2, delay: 0.5 }
    );
    
    tl.fromTo(imgRef.current,
      { scale: 1.2, opacity: 0 },
      { scale: 1, opacity: 1, duration: 1.5 },
      "-=1"
    );
  }, []);

  return (
    <section ref={heroRef} className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Overlay */}
      <div className="absolute inset-0 z-0">
        <div ref={imgRef} className="w-full h-full">
          <img 
            src="/assets/hero.png" 
            alt="Fitness Coach" 
            className="w-full h-full object-cover opacity-60"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent"></div>
      </div>

      <div className="section-container relative z-10 grid md:grid-cols-2 gap-12 items-center">
        <div ref={textRef}>
          <span className="inline-block px-4 py-1 rounded-full glass text-primary text-sm font-bold mb-6 tracking-wider uppercase">
            #1 Online Fitness Coaching
          </span>
          <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight">
            Transform Your <br />
            <span className="text-primary">Body & Lifestyle</span>
          </h1>
          <p className="text-xl text-gray-300 mb-10 max-w-lg leading-relaxed">
            Personalized coaching designed to help you lose weight, build muscle, and sustain a healthy lifestyle through science-based methods.
          </p>
          <div className="flex flex-wrap gap-4">
            <button className="btn-primary">Join Now</button>
            <button className="btn-outline">Book Consultation</button>
          </div>
        </div>
      </div>

      {/* Stats / Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-50">
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center pt-2">
          <div className="w-1 h-2 bg-primary rounded-full"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
