import React from 'react';
import { Check } from 'lucide-react';

const plans = [
  {
    name: 'Basic',
    price: '$49',
    period: '/month',
    features: ['Custom Workout Plan', 'Diet Guidelines', 'Weekly Progress Check', 'Email Support'],
    recommended: false
  },
  {
    name: 'Premium',
    price: '$99',
    period: '/month',
    features: ['Custom Workout Plan', 'Personalized Macro Plan', 'WhatsApp Support (Daily)', 'Video Consult (1/mo)', 'Supplement Guide'],
    recommended: true
  },
  {
    name: 'Elite',
    price: '$199',
    period: '/month',
    features: ['All Premium Features', 'Priority Support', 'Video Consult (Weekly)', 'Mindset Coaching', 'Home/Gym Flexibility'],
    recommended: false
  }
];

const Pricing = () => {
  return (
    <section id="pricing" className="bg-secondary-light">
      <div className="section-container">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Membership <span className="text-primary">Plans</span></h2>
          <p className="text-gray-400">Choose the plan that fits your goals and lifestyle.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, i) => (
            <div 
              key={i} 
              className={`relative p-8 rounded-3xl border-2 transition-all duration-300 ${plan.recommended ? 'bg-primary/5 border-primary scale-105 shadow-xl shadow-primary/5 z-10' : 'bg-black border-white/10 hover:border-white/30'}`}
            >
              {plan.recommended && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-black text-xs font-bold px-4 py-1 rounded-full uppercase">
                  Recommended
                </div>
              )}
              <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-4xl font-extrabold">{plan.price}</span>
                <span className="text-gray-500">{plan.period}</span>
              </div>
              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, j) => (
                  <li key={j} className="flex gap-3 text-sm text-gray-400">
                    <Check size={18} className="text-primary shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <button className={`w-full py-4 rounded-xl font-bold transition-all ${plan.recommended ? 'bg-primary text-black hover:bg-white' : 'bg-white/5 text-white hover:bg-white/10'}`}>
                Get Started
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
