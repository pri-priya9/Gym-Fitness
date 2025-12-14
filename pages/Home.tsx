import React, { useState } from 'react';
import Hero from '../components/Hero';
import { PROGRAMS, TESTIMONIALS } from '../constants';
import ProgramCard from '../components/ProgramCard';
import Modal from '../components/Modal';
import { ArrowRight, Quote } from 'lucide-react';
import { motion } from 'framer-motion';
import { NavLink } from 'react-router-dom';
import { Program } from '../types';

const Home: React.FC = () => {
  const [selectedProgram, setSelectedProgram] = useState<Program | null>(null);
  const featuredPrograms = PROGRAMS.slice(0, 3);

  return (
    <div className="bg-brand-black">
      <Hero />

      {/* Featured Programs Section */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div>
            <span className="text-brand-neon font-bold tracking-widest uppercase text-sm mb-2 block">Our Specialties</span>
            <h2 className="font-heading font-bold text-4xl md:text-5xl text-white uppercase italic">
              Push Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-red to-orange-500">Limits</span>
            </h2>
          </div>
          <NavLink to="/programs" className="hidden md:flex items-center gap-2 text-white hover:text-brand-red transition-colors font-bold uppercase tracking-wider text-sm">
            View All Programs <ArrowRight size={16} />
          </NavLink>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredPrograms.map((program) => (
            <ProgramCard 
              key={program.id} 
              program={program} 
              onClick={setSelectedProgram} 
            />
          ))}
        </div>
        
        <div className="mt-8 md:hidden flex justify-center">
             <NavLink to="/programs" className="flex items-center gap-2 text-white hover:text-brand-red transition-colors font-bold uppercase tracking-wider text-sm">
            View All Programs <ArrowRight size={16} />
          </NavLink>
        </div>
      </section>

      {/* Marquee Banner */}
      <div className="bg-brand-neon py-4 overflow-hidden -skew-y-2">
        <div className="whitespace-nowrap animate-marquee flex gap-8 items-center text-brand-black font-heading font-bold text-2xl uppercase tracking-widest">
           {[...Array(10)].map((_, i) => (
             <React.Fragment key={i}>
                <span>Discipline</span>
                <span>•</span>
                <span>Power</span>
                <span>•</span>
                <span>Results</span>
                <span>•</span>
             </React.Fragment>
           ))}
        </div>
      </div>

      {/* Testimonials */}
      <section className="py-24 bg-brand-charcoal relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-brand-red/5 rounded-full blur-[80px]" />
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-brand-red font-bold tracking-widest uppercase text-sm mb-2 block">Success Stories</span>
            <h2 className="font-heading font-bold text-4xl text-white uppercase italic">Transformations</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t, i) => (
              <motion.div 
                key={t.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="bg-brand-black p-8 border-l-4 border-brand-red relative"
              >
                <Quote size={40} className="text-brand-charcoal absolute top-4 right-4" />
                <p className="text-gray-300 italic mb-6 leading-relaxed relative z-10">"{t.quote}"</p>
                <div className="flex items-center gap-4">
                  <img src={t.image} alt={t.name} className="w-12 h-12 rounded-full object-cover border-2 border-brand-charcoal" />
                  <div>
                    <h4 className="font-bold text-white uppercase">{t.name}</h4>
                    <span className="text-xs text-brand-neon font-semibold">{t.transformation}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 relative">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1548690312-e3b507d8c110?q=80&w=2574&auto=format&fit=crop')] bg-cover bg-center bg-fixed opacity-20" />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="font-heading font-bold text-5xl md:text-7xl text-white uppercase italic mb-6">
            Start Your <br /><span className="text-brand-red">Journey</span> Today
          </h2>
          <p className="text-gray-300 text-lg mb-10 max-w-2xl mx-auto">
            Don't wait for inspiration. Create it through action. Join the IronPulse family and discover what you're truly capable of.
          </p>
          <NavLink 
            to="/contact" 
            className="inline-block px-10 py-5 bg-brand-neon text-brand-black font-heading font-bold text-xl uppercase tracking-widest hover:bg-white transition-colors skew-x-[-10deg]"
          >
            <span className="block skew-x-[10deg]">Get Free Pass</span>
          </NavLink>
        </div>
      </section>

      {/* Program Details Modal */}
      <Modal 
        isOpen={!!selectedProgram} 
        onClose={() => setSelectedProgram(null)} 
        program={selectedProgram} 
      />
    </div>
  );
};

export default Home;