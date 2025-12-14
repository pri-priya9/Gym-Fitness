import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Clock, BarChart, Trophy, Calendar, CheckCircle, ArrowLeft, User, Mail, ChevronRight } from 'lucide-react';
import { Program } from '../types';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  program: Program | null;
}

type ModalView = 'details' | 'form' | 'success';

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, program }) => {
  const [view, setView] = useState<ModalView>('details');

  // Lock body scroll and reset view when modal is open
  useEffect(() => {
    if (isOpen) {
      setView('details');
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, program]);

  if (!program) return null;

  const renderDetails = () => (
    <div className="flex flex-col h-full">
      <div>
         <span className="inline-block px-3 py-1 mb-3 rounded-full bg-brand-neon/10 text-brand-neon font-bold text-xs uppercase tracking-widest border border-brand-neon/20">
            {program.category}
         </span>
         <h2 className="font-heading font-bold text-3xl md:text-4xl text-white uppercase italic mb-4 leading-none">
            {program.title}
         </h2>
      </div>
      
      <p className="text-gray-300 text-sm md:text-base leading-relaxed mb-6 border-l-2 border-brand-red pl-4">
        {program.description}
      </p>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8 bg-brand-black/30 p-4 rounded-lg border border-white/5">
        <div className="flex items-center gap-3 text-gray-300 text-sm">
          <Clock size={18} className="text-brand-red" />
          <span>Duration: <span className="text-white font-bold">{program.duration}</span></span>
        </div>
        <div className="flex items-center gap-3 text-gray-300 text-sm">
          <BarChart size={18} className="text-brand-red" />
          <span>Intensity: <span className="text-white font-bold">{program.intensity}</span></span>
        </div>
        <div className="flex items-center gap-3 text-gray-300 text-sm">
          <Trophy size={18} className="text-brand-red" />
          <span>Level: <span className="text-white font-bold">{program.difficulty}</span></span>
        </div>
         <div className="flex items-center gap-3 text-gray-300 text-sm">
          <CheckCircle size={18} className="text-brand-red" />
          <span>Equipment Provided</span>
        </div>
      </div>

      <div className="mt-auto pt-4 border-t border-white/10">
        <button 
          onClick={() => setView('form')}
          className="group w-full py-4 bg-brand-red hover:bg-red-600 text-white font-bold uppercase tracking-widest transition-all skew-x-[-5deg] hover:skew-x-0 shadow-[0_4px_14px_0_rgba(230,57,70,0.39)] hover:shadow-[0_6px_20px_rgba(230,57,70,0.23)] flex items-center justify-center gap-2"
        >
          <span className="skew-x-[5deg]">Book This Class</span>
          <ChevronRight className="w-5 h-5 skew-x-[5deg] group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </div>
  );

  const renderForm = () => (
    <div className="flex flex-col h-full">
      <button 
        onClick={() => setView('details')}
        className="flex items-center gap-2 text-gray-400 hover:text-white mb-6 text-sm font-bold uppercase tracking-wider transition-colors w-fit"
      >
        <ArrowLeft size={16} /> Back to Details
      </button>

      <h2 className="font-heading font-bold text-3xl text-white uppercase italic mb-2">
        Book Session
      </h2>
      <p className="text-brand-neon font-bold text-sm mb-6 uppercase tracking-wider">{program.title}</p>

      <form className="space-y-5 flex-grow" onSubmit={(e) => { e.preventDefault(); setView('success'); }}>
        <div className="space-y-1">
          <label className="text-xs font-bold uppercase text-gray-500 tracking-wider">Full Name</label>
          <div className="relative group">
            <User className="absolute left-3 top-3.5 text-gray-500 group-focus-within:text-brand-neon transition-colors" size={18} />
            <input required type="text" className="w-full bg-brand-black/50 border border-white/10 rounded-none py-3 pl-10 pr-4 text-white focus:border-brand-neon focus:outline-none transition-colors placeholder-gray-600" placeholder="Enter your name" />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-xs font-bold uppercase text-gray-500 tracking-wider">Email Address</label>
          <div className="relative group">
             <Mail className="absolute left-3 top-3.5 text-gray-500 group-focus-within:text-brand-neon transition-colors" size={18} />
             <input required type="email" className="w-full bg-brand-black/50 border border-white/10 rounded-none py-3 pl-10 pr-4 text-white focus:border-brand-neon focus:outline-none transition-colors placeholder-gray-600" placeholder="Enter your email" />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
           <div className="space-y-1">
            <label className="text-xs font-bold uppercase text-gray-500 tracking-wider">Date</label>
            <div className="relative group">
               <Calendar className="absolute left-3 top-3.5 text-gray-500 group-focus-within:text-brand-neon transition-colors" size={18} />
               <input required type="date" className="w-full bg-brand-black/50 border border-white/10 rounded-none py-3 pl-10 pr-4 text-white focus:border-brand-neon focus:outline-none transition-colors [color-scheme:dark]" />
            </div>
          </div>
          <div className="space-y-1">
             <label className="text-xs font-bold uppercase text-gray-500 tracking-wider">Time slot</label>
             <div className="relative">
                <select className="w-full bg-brand-black/50 border border-white/10 rounded-none py-3 px-4 text-white focus:border-brand-neon focus:outline-none transition-colors appearance-none cursor-pointer">
                    <option>06:00 AM</option>
                    <option>09:00 AM</option>
                    <option>12:00 PM</option>
                    <option>05:30 PM</option>
                    <option>07:00 PM</option>
                </select>
                <div className="absolute right-3 top-3.5 pointer-events-none text-gray-500">
                    <Clock size={16} />
                </div>
             </div>
          </div>
        </div>

        <div className="pt-6 mt-auto">
          <button type="submit" className="w-full py-4 bg-brand-neon text-brand-black font-heading font-bold text-lg uppercase tracking-widest hover:bg-white transition-colors skew-x-[-5deg] shadow-[0_0_15px_rgba(199,240,0,0.2)]">
            <span className="block skew-x-[5deg]">Confirm Booking</span>
          </button>
        </div>
      </form>
    </div>
  );

  const renderSuccess = () => (
    <div className="flex flex-col items-center justify-center h-full text-center py-8 animate-in fade-in zoom-in duration-300">
      <motion.div 
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 10 }}
        className="w-24 h-24 rounded-full bg-brand-neon/10 text-brand-neon flex items-center justify-center mb-6 border-2 border-brand-neon shadow-[0_0_20px_rgba(199,240,0,0.3)]"
      >
        <CheckCircle size={48} />
      </motion.div>
      
      <h2 className="font-heading font-bold text-4xl text-white uppercase italic mb-4">
        You're In!
      </h2>
      <div className="bg-brand-black/50 p-6 border-l-4 border-brand-neon text-left w-full max-w-sm mb-8">
        <p className="text-gray-400 text-xs uppercase font-bold tracking-wider mb-1">Class</p>
        <p className="text-white font-bold text-lg mb-3">{program.title}</p>
        <p className="text-gray-400 text-xs uppercase font-bold tracking-wider mb-1">Status</p>
        <p className="text-brand-neon font-bold">Confirmed</p>
      </div>
      <p className="text-gray-400 text-sm mb-8">
        We've sent a confirmation email with all the details. Get ready to sweat.
      </p>

      <button 
        onClick={onClose}
        className="w-full py-4 bg-brand-charcoal border border-white/10 text-white font-bold uppercase tracking-widest hover:bg-white/5 hover:border-white/30 transition-all"
      >
        Close
      </button>
    </div>
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-md"
          />
          
          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ 
              opacity: 1, 
              scale: 1, 
              y: 0,
              transition: { type: 'spring', damping: 25, stiffness: 300 } 
            }}
            exit={{ opacity: 0, scale: 0.95, y: 20, transition: { duration: 0.2 } }}
            className="relative w-full max-w-3xl bg-brand-charcoal border border-white/10 rounded-xl overflow-hidden shadow-2xl flex flex-col md:flex-row max-h-[90vh] md:h-[500px]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-30 p-2 bg-black/60 rounded-full text-white hover:text-brand-red hover:bg-white/10 transition-all border border-white/10"
            >
              <X size={20} />
            </button>

            {/* Image Section - Hidden on form/success views on mobile to save space */}
            <div className={`w-full md:w-2/5 h-48 md:h-full relative shrink-0 transition-all duration-500 ease-in-out ${view !== 'details' ? 'hidden md:block' : 'block'}`}>
              <img
                src={program.image}
                alt={program.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal to-transparent md:bg-gradient-to-r md:from-transparent md:to-brand-charcoal/80" />
            </div>
            
            {/* Content Section */}
            <div className="flex-1 p-6 md:p-8 flex flex-col overflow-y-auto">
              <AnimatePresence mode="wait" initial={false}>
                 <motion.div
                    key={view}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.2 }}
                    className="h-full"
                 >
                   {view === 'details' && renderDetails()}
                   {view === 'form' && renderForm()}
                   {view === 'success' && renderSuccess()}
                 </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default Modal;