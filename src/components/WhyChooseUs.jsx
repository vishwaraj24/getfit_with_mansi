import React from 'react';
import { ShieldCheck, ClipboardList, Headset, Smartphone, TrendingUp } from 'lucide-react';

const features = [
  { icon: <ShieldCheck />, title: 'Certified Guidance', desc: 'Expert advice from a certified fitness professional.' },
  { icon: <ClipboardList />, title: 'Personalized Plans', desc: 'No cookie-cutter routines. Everything is built for YOU.' },
  { icon: <Headset />, title: 'Daily Support', desc: 'Direct WhatsApp access for questions and motivation.' },
  { icon: <Smartphone />, title: 'Flexible Coaching', desc: 'Train anywhere, anytime with our mobile-friendly approach.' },
  { icon: <TrendingUp />, title: 'Progress Tracking', desc: 'Weekly check-ins and data-driven adjustments.' }
];

const WhyChooseUs = () => {
  return (
    <section className="bg-secondary-light overflow-hidden">
      <div className="section-container">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <div className="lg:w-1/2">
            <h2 className="text-4xl md:text-5xl font-bold mb-8">Why Start Your <br />Journey With <span className="text-primary">Us?</span></h2>
            <p className="text-gray-400 mb-8 max-w-lg">
              We don't just give you a plan; we give you a partner. Our methodology is built on transparency, science, and empathy.
            </p>
            <button className="btn-primary">Get Started Now</button>
          </div>

          <div className="lg:w-1/2 grid sm:grid-cols-2 gap-6">
            {features.map((f, i) => (
              <div key={i} className="p-6 rounded-2xl glass-dark hover:bg-primary/10 transition-colors border-white/5">
                <div className="text-primary mb-4">{f.icon}</div>
                <h4 className="text-xl font-bold mb-2">{f.title}</h4>
                <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
