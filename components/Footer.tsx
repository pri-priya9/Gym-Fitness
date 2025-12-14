import React from 'react';
import { NavLink } from 'react-router-dom';
import { Instagram, Youtube, Twitter, MapPin, Mail, Phone } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-charcoal text-white pt-16 pb-8 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
        
        {/* Brand */}
        <div className="space-y-4">
          <h2 className="font-heading font-bold text-3xl tracking-wider text-white">
            IRON<span className="text-brand-red">PULSE</span>
          </h2>
          <p className="text-gray-400 text-sm leading-relaxed">
            Forging elite bodies and unbreakable minds. Join the revolution of modern fitness.
          </p>
          <div className="flex gap-4 pt-2">
            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-red transition-colors text-white">
              <Instagram size={18} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-red transition-colors text-white">
              <Youtube size={18} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-red transition-colors text-white">
              <Twitter size={18} />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-heading font-bold text-lg mb-6 text-brand-neon">Explore</h3>
          <ul className="space-y-3">
            <li><NavLink to="/programs" className="text-gray-400 hover:text-white transition-colors">Programs</NavLink></li>
            <li><NavLink to="/about" className="text-gray-400 hover:text-white transition-colors">Trainers</NavLink></li>
            <li><NavLink to="/about" className="text-gray-400 hover:text-white transition-colors">Philosophy</NavLink></li>
            <li><NavLink to="/contact" className="text-gray-400 hover:text-white transition-colors">Membership</NavLink></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="font-heading font-bold text-lg mb-6 text-brand-neon">Visit Us</h3>
          <ul className="space-y-4">
            <li className="flex items-start gap-3 text-gray-400">
              <MapPin size={20} className="text-brand-red shrink-0" />
              <span>101 Iron Street, Muscle District<br />Metro City, NY 10012</span>
            </li>
            <li className="flex items-center gap-3 text-gray-400">
              <Phone size={20} className="text-brand-red shrink-0" />
              <span>+1 (555) 012-3456</span>
            </li>
            <li className="flex items-center gap-3 text-gray-400">
              <Mail size={20} className="text-brand-red shrink-0" />
              <span>strength@ironpulse.com</span>
            </li>
          </ul>
        </div>

        {/* Newsletter (Visual only) */}
        <div>
          <h3 className="font-heading font-bold text-lg mb-6 text-brand-neon">Newsletter</h3>
          <p className="text-gray-400 text-sm mb-4">Get daily tips and nutrition guides.</p>
          <div className="flex">
            <input 
              type="email" 
              placeholder="Email Address" 
              className="bg-white/5 border border-white/10 px-4 py-2 w-full focus:outline-none focus:border-brand-neon text-white text-sm"
            />
            <button className="bg-brand-red px-4 font-bold uppercase text-sm hover:bg-red-600 transition-colors">
              Go
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 pt-12 mt-12 border-t border-white/5 text-center md:text-left flex flex-col md:flex-row justify-between items-center text-gray-500 text-xs">
        <p>&copy; {new Date().getFullYear()} IronPulse Fitness. All rights reserved.</p>
        <div className="flex gap-6 mt-4 md:mt-0">
          <a href="#" className="hover:text-white">Privacy Policy</a>
          <a href="#" className="hover:text-white">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;