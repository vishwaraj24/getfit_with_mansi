import React from 'react';
import { Users, Target, Activity } from 'lucide-react';

const About = () => {
  const stats = [
    { icon: <Users className="text-primary" />, label: 'Clients Trained', value: '500+' },
    { icon: <Target className="text-primary" />, label: 'Success Stories', value: '98%' },
    { icon: <Activity className="text-primary" />, label: 'Online Sessions', value: '1200+' },
  ];

  return (
    <section id="about" className="bg-secondary-light">
      <div className="section-container">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="aspect-square rounded-3xl overflow-hidden border-4 border-primary/20 shadow-2xl shadow-primary/10">
              <img 
                src="/assets/coach.png" 
                alt="Coach Mansi" 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 glass p-6 rounded-2xl hidden md:block">
              <p className="text-primary font-bold text-xl">Mansi</p>
              <p className="text-gray-400 text-sm">Founder & Head Coach</p>
            </div>
          </div>

          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-8">
              Expert Guidance for a <span className="text-primary">Fitter You</span>
            </h2>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Hi, I'm Mansi! My journey into fitness started with a simple goal: to feel better and move better. Over the years, I've transformed that passion into a mission to help others achieve their dream bodies.
            </p>
            <p className="text-gray-400 mb-10 leading-relaxed">
              I believe that fitness is not just about a temporary change but a lifelong transformation. My coaching combines personalized nutrition, efficient workouts, and constant support to ensure you stay on track.
            </p>
            
            <div className="grid grid-cols-3 gap-4">
              {stats.map((stat, i) => (
                <div key={i} className="text-center">
                  <div className="flex justify-center mb-2">{stat.icon}</div>
                  <p className="text-2xl font-bold">{stat.value}</p>
                  <p className="text-xs text-gray-500 uppercase tracking-widest">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
