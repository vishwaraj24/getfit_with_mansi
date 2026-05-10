import React from 'react';
import { Mail, Phone, Instagram, Send, MessageCircle } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="bg-black">
      <div className="section-container">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-8">Ready to <span className="text-primary">Transform?</span></h2>
            <p className="text-gray-400 mb-10 leading-relaxed max-w-lg">
              Have questions about my coaching? Reach out via the form or through social media. I usually respond within 24 hours.
            </p>

            <div className="space-y-6">
              <div className="flex items-center gap-4 group cursor-pointer">
                <div className="w-12 h-12 rounded-full glass flex items-center justify-center group-hover:bg-primary transition-colors">
                  <Mail size={20} className="group-hover:text-black" />
                </div>
                <div>
                  <p className="text-sm text-gray-500 uppercase font-bold tracking-widest">Email</p>
                  <p className="font-medium">mansi@getfit.com</p>
                </div>
              </div>

              <div className="flex items-center gap-4 group cursor-pointer">
                <div className="w-12 h-12 rounded-full glass flex items-center justify-center group-hover:bg-primary transition-colors">
                  <Phone size={20} className="group-hover:text-black" />
                </div>
                <div>
                  <p className="text-sm text-gray-500 uppercase font-bold tracking-widest">WhatsApp</p>
                  <p className="font-medium">+91 98765 43210</p>
                </div>
              </div>

              <div className="flex items-center gap-4 group cursor-pointer">
                <div className="w-12 h-12 rounded-full glass flex items-center justify-center group-hover:bg-primary transition-colors">
                  <Instagram size={20} className="group-hover:text-black" />
                </div>
                <div>
                  <p className="text-sm text-gray-500 uppercase font-bold tracking-widest">Instagram</p>
                  <p className="font-medium">@getfit_with_mansi</p>
                </div>
              </div>
            </div>
          </div>

          <div className="glass p-8 rounded-3xl border-white/5">
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-400">Full Name</label>
                  <input type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-primary outline-none transition-colors" placeholder="John Doe" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-400">Email Address</label>
                  <input type="email" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-primary outline-none transition-colors" placeholder="john@example.com" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2 text-gray-400">Goal</label>
                <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-primary outline-none transition-colors appearance-none">
                  <option>Weight Loss</option>
                  <option>Muscle Building</option>
                  <option>Lifestyle Transformation</option>
                  <option>Diet Only</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2 text-gray-400">Message</label>
                <textarea rows="4" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:border-primary outline-none transition-colors" placeholder="Tell me about your fitness journey..."></textarea>
              </div>
              <button className="btn-primary w-full flex items-center justify-center gap-2">
                Send Message <Send size={18} />
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Floating WhatsApp */}
      <a 
        href="https://wa.me/919876543210" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 w-16 h-16 bg-[#25D366] text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all z-50 animate-pulse"
      >
        <MessageCircle size={32} />
      </a>
    </section>
  );
};

export default Contact;
