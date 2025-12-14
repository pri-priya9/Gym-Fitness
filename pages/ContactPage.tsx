import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

const ContactPage: React.FC = () => {
  return (
    <div className="pt-24 pb-20 bg-brand-black min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-brand-red font-bold tracking-widest uppercase text-sm mb-2 block">Join the Club</span>
            <h1 className="font-heading font-bold text-5xl text-white uppercase italic mb-8">
              Start Your <br />Membership
            </h1>
            
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-gray-400 text-xs uppercase font-bold tracking-wider">First Name</label>
                  <input type="text" className="w-full bg-brand-charcoal border border-white/10 p-4 text-white focus:outline-none focus:border-brand-neon transition-colors" placeholder="John" />
                </div>
                <div className="space-y-2">
                  <label className="text-gray-400 text-xs uppercase font-bold tracking-wider">Last Name</label>
                  <input type="text" className="w-full bg-brand-charcoal border border-white/10 p-4 text-white focus:outline-none focus:border-brand-neon transition-colors" placeholder="Doe" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-gray-400 text-xs uppercase font-bold tracking-wider">Email Address</label>
                <input type="email" className="w-full bg-brand-charcoal border border-white/10 p-4 text-white focus:outline-none focus:border-brand-neon transition-colors" placeholder="john@example.com" />
              </div>

              <div className="space-y-2">
                <label className="text-gray-400 text-xs uppercase font-bold tracking-wider">Goal</label>
                <select className="w-full bg-brand-charcoal border border-white/10 p-4 text-white focus:outline-none focus:border-brand-neon transition-colors">
                  <option>Weight Loss</option>
                  <option>Muscle Gain</option>
                  <option>General Fitness</option>
                  <option>Athletic Performance</option>
                </select>
              </div>

              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-4 bg-brand-neon text-brand-black font-heading font-bold uppercase tracking-widest text-lg hover:bg-white transition-colors skew-x-[-5deg] mt-4 shadow-[0_0_20px_rgba(199,240,0,0.3)]"
              >
                <span className="block skew-x-[5deg]">Join Now</span>
              </motion.button>
            </form>
          </motion.div>

          {/* Map & Info */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-12"
          >
            {/* Real Google Map Embed with CSS Dark Mode Filter */}
            <div className="w-full h-80 bg-brand-charcoal relative rounded-lg overflow-hidden border border-white/10 group shadow-2xl">
              <iframe
                title="Gym Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d193595.15830869428!2d-74.119763973046!3d40.69766374874431!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2s!4v1645564756836!5m2!1sen!2s"
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'grayscale(100%) invert(90%) contrast(1.2) brightness(0.8)' }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
              {/* Custom Marker Overlay (Visual Flourish) */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
                <div className="w-12 h-12 bg-brand-red rounded-full flex items-center justify-center animate-bounce shadow-[0_0_20px_rgba(230,57,70,0.8)] border-4 border-brand-black">
                   <MapPin className="text-white fill-white" />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h3 className="font-heading font-bold text-2xl text-white uppercase border-l-4 border-brand-neon pl-4">Contact</h3>
                <div className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors">
                  <Phone size={20} className="text-brand-red" />
                  <span>(555) 123-4567</span>
                </div>
                <div className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors">
                  <Mail size={20} className="text-brand-red" />
                  <span>info@ironpulse.com</span>
                </div>
                <div className="flex items-start gap-3 text-gray-400 hover:text-white transition-colors">
                  <MapPin size={20} className="text-brand-red shrink-0" />
                  <span>101 Iron Street, Muscle District<br />Metro City, NY 10012</span>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="font-heading font-bold text-2xl text-white uppercase border-l-4 border-brand-neon pl-4">Hours</h3>
                <ul className="text-gray-400 space-y-3 text-sm">
                  <li className="flex justify-between items-center border-b border-white/5 pb-2">
                    <span className="flex items-center gap-2"><Clock size={14} className="text-brand-red" /> Mon - Fri</span> 
                    <span className="text-white font-bold">5:00 AM - 11:00 PM</span>
                  </li>
                  <li className="flex justify-between items-center border-b border-white/5 pb-2">
                    <span className="flex items-center gap-2"><Clock size={14} className="text-brand-red" /> Saturday</span> 
                    <span className="text-white font-bold">6:00 AM - 9:00 PM</span>
                  </li>
                  <li className="flex justify-between items-center border-b border-white/5 pb-2">
                    <span className="flex items-center gap-2"><Clock size={14} className="text-brand-red" /> Sunday</span> 
                    <span className="text-white font-bold">7:00 AM - 8:00 PM</span>
                  </li>
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
      
      {/* Mobile Sticky Footer Button */}
      <div className="fixed bottom-0 left-0 w-full p-4 bg-brand-black/90 backdrop-blur border-t border-white/10 md:hidden z-40">
        <motion.button 
          whileTap={{ scale: 0.95 }}
          className="w-full py-3 bg-brand-red text-white font-bold uppercase tracking-wider rounded-sm shadow-lg"
        >
          Join Now
        </motion.button>
      </div>
    </div>
  );
};

export default ContactPage;