import React from 'react';
import { motion } from 'framer-motion';
import { Clock, BarChart, ArrowRight } from 'lucide-react';
import { Program } from '../types';

interface ProgramCardProps {
  program: Program;
  onClick: (program: Program) => void;
}

const ProgramCard: React.FC<ProgramCardProps> = ({ program, onClick }) => {
  return (
    <motion.div
      layoutId={`program-${program.id}`}
      whileHover={{ y: -10, scale: 1.02 }}
      className="group relative bg-brand-charcoal overflow-hidden border border-white/5 hover:border-brand-neon/50 transition-colors cursor-pointer flex flex-col h-full"
      onClick={() => onClick(program)}
    >
      {/* Image Overlay */}
      <div className="relative h-64 overflow-hidden shrink-0">
        <div className="absolute inset-0 bg-brand-black/40 group-hover:bg-brand-black/10 transition-colors z-10" />
        <img
          src={program.image}
          alt={program.title}
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 grayscale group-hover:grayscale-0"
        />
        <div className="absolute top-4 right-4 z-20 bg-brand-red text-white text-xs font-bold uppercase px-3 py-1 rounded-sm shadow-lg">
          {program.difficulty}
        </div>
      </div>

      {/* Content */}
      <div className="p-6 relative flex flex-col flex-grow">
        <div className="mb-4">
          <h3 className="font-heading font-bold text-2xl text-white mb-1 uppercase italic">{program.title}</h3>
          <p className="text-brand-neon text-sm font-semibold uppercase tracking-wider">{program.category}</p>
        </div>

        <div className="flex items-center gap-4 text-gray-400 text-sm mb-6 mt-auto">
          <div className="flex items-center gap-1">
            <Clock size={16} className="text-brand-red" />
            {program.duration}
          </div>
          <div className="flex items-center gap-1">
            <BarChart size={16} className="text-brand-red" />
            {program.intensity}
          </div>
        </div>

        <motion.button
          whileHover={{ x: 5 }}
          whileTap={{ scale: 0.95 }}
          className="w-full py-3 bg-white/5 hover:bg-brand-neon hover:text-brand-black text-white font-bold uppercase text-sm tracking-wider transition-all flex items-center justify-center gap-2 group-hover:gap-4 mt-auto"
        >
          View Details <ArrowRight size={16} />
        </motion.button>
      </div>
      
      {/* Decorative accent */}
      <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-brand-red to-brand-neon transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
    </motion.div>
  );
};

export default ProgramCard;