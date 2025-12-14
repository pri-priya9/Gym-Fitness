import React from 'react';
import { motion } from 'framer-motion';
import { TRAINERS } from '../constants';
import { Target, Heart, Zap } from 'lucide-react';

const AboutPage: React.FC = () => {
  return (
    <div className="pt-24 pb-20 bg-brand-black min-h-screen">
      
      {/* Hero Text */}
      <section className="max-w-7xl mx-auto px-6 mb-24">
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.8 }}
           className="text-center"
        >
          <span className="text-brand-neon font-bold tracking-widest uppercase text-sm mb-4 block">The IronPulse Story</span>
          <h1 className="font-heading font-bold text-5xl md:text-7xl text-white uppercase italic mb-8">
            More Than Just <br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-red to-brand-neon">Iron & Steel</span>
          </h1>
          <p className="text-gray-300 text-lg max-w-3xl mx-auto leading-relaxed">
            Founded in 2014, IronPulse began with a simple philosophy: fitness shouldn't be a chore, it should be the highlight of your day. We've built a sanctuary where discipline meets luxury, and where every drop of sweat brings you closer to your best self.
          </p>
        </motion.div>
      </section>

      {/* Values */}
      <section className="bg-brand-charcoal py-20 mb-24">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12">
          {[
            { icon: Target, title: 'Precision', text: 'Targeted programming based on biomechanics, not bro-science.' },
            { icon: Heart, title: 'Community', text: 'A tribe of like-minded individuals pushing each other to greatness.' },
            { icon: Zap, title: 'Energy', text: 'An electric atmosphere fueled by premium sound and lighting.' },
          ].map((item, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="text-center"
            >
              <div className="w-16 h-16 mx-auto bg-brand-black rounded-full flex items-center justify-center mb-6 text-brand-red border border-white/10">
                <item.icon size={32} />
              </div>
              <h3 className="text-2xl font-heading font-bold text-white uppercase mb-4">{item.title}</h3>
              <p className="text-gray-400">{item.text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Team */}
      <section className="max-w-7xl mx-auto px-6">
        <h2 className="font-heading font-bold text-4xl text-white uppercase italic mb-12 text-center">Elite Trainers</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {TRAINERS.map((trainer, idx) => (
            <motion.div
              key={trainer.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="group relative h-[500px] overflow-hidden rounded-lg bg-brand-charcoal"
            >
              <img 
                src={trainer.image} 
                alt={trainer.name} 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-90" />
              
              <div className="absolute bottom-0 left-0 w-full p-8 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                <h3 className="font-heading font-bold text-2xl text-white uppercase mb-1">{trainer.name}</h3>
                <p className="text-brand-neon font-bold text-sm uppercase mb-4">{trainer.role}</p>
                <p className="text-gray-300 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {trainer.bio}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default AboutPage;