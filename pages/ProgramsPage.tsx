import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PROGRAMS } from '../constants';
import ProgramCard from '../components/ProgramCard';
import Modal from '../components/Modal';
import { Program } from '../types';

const categories = ['All', 'Strength', 'Cardio', 'Yoga', 'CrossFit', 'Mobility'];

const ProgramsPage: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedProgram, setSelectedProgram] = useState<Program | null>(null);

  const filteredPrograms = activeFilter === 'All' 
    ? PROGRAMS 
    : PROGRAMS.filter(p => p.category === activeFilter);

  return (
    <div className="pt-24 pb-20 bg-brand-black min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="text-center mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-heading font-bold text-5xl md:text-7xl text-white uppercase italic mb-6"
          >
            Our <span className="text-brand-red">Programs</span>
          </motion.h1>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Scientific programming designed to build muscle, burn fat, and improve longevity.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-6 py-2 border border-white/10 font-bold uppercase tracking-wider text-sm transition-all skew-x-[-10deg] ${
                activeFilter === cat 
                  ? 'bg-brand-red text-white border-brand-red' 
                  : 'bg-transparent text-gray-400 hover:text-white hover:border-white/30'
              }`}
            >
              <span className="block skew-x-[10deg]">{cat}</span>
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence>
            {filteredPrograms.map((program) => (
              <motion.div
                key={program.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
              >
                <ProgramCard program={program} onClick={setSelectedProgram} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <Modal 
        isOpen={!!selectedProgram} 
        onClose={() => setSelectedProgram(null)} 
        program={selectedProgram} 
      />
    </div>
  );
};

export default ProgramsPage;