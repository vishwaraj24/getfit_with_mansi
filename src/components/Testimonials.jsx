import React from 'react';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah J.',
    role: 'Weight Loss Client',
    text: 'Working with Mansi was a game changer. I lost 15kg in 4 months and I feel stronger than ever!',
    rating: 5
  },
  {
    name: 'Michael R.',
    role: 'Muscle Building',
    text: 'The personalized workout plans are incredible. Everything is explained clearly and the support is 24/7.',
    rating: 5
  },
  {
    name: 'Anjali P.',
    role: 'Lifestyle Change',
    text: 'I never thought I could stick to a diet. Mansi made it easy and sustainable without feeling restricted.',
    rating: 5
  }
];

const Testimonials = () => {
  return (
    <section id="transformation" className="bg-black">
      <div className="section-container">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Client <span className="text-primary">Transformations</span></h2>
          <p className="text-gray-400">Real people, real results. See the impact of dedicated coaching.</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 mb-20">
          <div className="rounded-3xl overflow-hidden border-2 border-white/10 group relative">
            <img 
              src="/assets/transformation.png" 
              alt="Transformation" 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-8">
              <div>
                <p className="text-primary font-bold text-2xl mb-1">12 Weeks Progress</p>
                <p className="text-gray-300">Sustainable weight loss & toning</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-center gap-6">
            {testimonials.map((t, i) => (
              <div key={i} className="glass p-6 rounded-2xl relative">
                <Quote className="absolute top-4 right-6 text-primary/20" size={40} />
                <div className="flex gap-1 mb-3">
                  {[...Array(t.rating)].map((_, i) => <Star key={i} size={14} className="fill-primary text-primary" />)}
                </div>
                <p className="text-gray-300 italic mb-4">"{t.text}"</p>
                <div>
                  <p className="font-bold">{t.name}</p>
                  <p className="text-xs text-gray-500 uppercase">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
