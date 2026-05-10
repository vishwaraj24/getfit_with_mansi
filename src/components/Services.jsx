import React from 'react';
import { Dumbbell, Utensils, Calendar, Video, RefreshCw } from 'lucide-react';
import { motion } from 'framer-motion';

const services = [
  {
    icon: <Dumbbell size={32} />,
    title: 'Weight Loss Coaching',
    desc: 'Targeted programs to shed fat effectively while maintaining lean muscle.'
  },
  {
    icon: <Utensils size={32} />,
    title: 'Diet & Nutrition',
    desc: 'Custom meal plans tailored to your metabolism and lifestyle preferences.'
  },
  {
    icon: <Calendar size={32} />,
    title: 'Workout Plans',
    desc: 'Dynamic exercise routines you can follow at home or in the gym.'
  },
  {
    icon: <Video size={32} />,
    title: 'Online Consultation',
    desc: '1-on-1 video calls to discuss progress, form, and adjustments.'
  },
  {
    icon: <RefreshCw size={32} />,
    title: 'Lifestyle Transformation',
    desc: 'Holistic approach to mindset, sleep, and sustainable habit building.'
  }
];

const Services = () => {
  return (
    <section id="services" className="bg-black">
      <div className="section-container">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Premium <span className="text-primary">Services</span></h2>
          <p className="text-gray-400 max-w-2xl mx-auto">Everything you need to reach your peak potential, all in one place.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <motion.div 
              key={i}
              whileHover={{ scale: 1.05, translateY: -10 }}
              className="glass p-8 rounded-3xl hover:border-primary/50 transition-colors group cursor-default"
            >
              <div className="text-primary mb-6 group-hover:scale-110 transition-transform duration-300">
                {service.icon}
              </div>
              <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
              <p className="text-gray-400 leading-relaxed">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
