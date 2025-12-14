import React, { useEffect, useRef } from 'react';
import { NavLink } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Play } from 'lucide-react';
import { STATS } from '../constants';

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

const Hero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Timeline for initial entrance
      const tl = gsap.timeline();

      tl.from(textRef.current?.querySelectorAll('.hero-text') || [], {
        y: 100,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: 'power4.out',
      })
      .from(imageRef.current, {
        x: 100,
        opacity: 0,
        duration: 1.2,
        ease: 'power4.out',
      }, '-=0.8')
      .from(statsRef.current?.children || [], {
        y: 20,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'back.out(1.7)',
      }, '-=0.5');

      // Parallax effect on scroll
      gsap.to(imageRef.current, {
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
        y: 150,
      });

      gsap.to(textRef.current, {
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
        y: -100,
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative min-h-screen flex items-center overflow-hidden bg-brand-black pt-20">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-brand-black via-brand-charcoal to-black z-0" />
      
      {/* Abstract Shapes */}
      <div className="absolute top-20 right-0 w-[500px] h-[500px] bg-brand-red/10 rounded-full blur-[100px] animate-pulse" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-brand-neon/5 rounded-full blur-[120px]" />

      <div className="container mx-auto px-6 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        {/* Left Content */}
        <div ref={textRef} className="space-y-8">
          
          <h1 className="hero-text font-heading font-bold text-5xl md:text-7xl lg:text-8xl leading-[0.9] text-white uppercase">
            Forge Your <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-red to-orange-600">Legacy</span>
          </h1>
          
          <p className="hero-text text-gray-400 text-lg md:text-xl max-w-xl leading-relaxed">
            Experience the pinnacle of fitness engineering. Premium equipment, 
            world-class trainers, and an atmosphere that demands greatness.
          </p>

          <div className="hero-text flex flex-wrap gap-4 pt-4">
            <NavLink 
              to="/contact" 
              className="group relative px-8 py-4 bg-brand-red text-white font-heading font-bold uppercase tracking-widest overflow-hidden skew-x-[-10deg]"
            >
              <span className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              <span className="relative block skew-x-[10deg] flex items-center gap-2">
                Join Now <ArrowRight size={20} />
              </span>
            </NavLink>
            
            <NavLink 
              to="/programs" 
              className="group px-8 py-4 border border-white/20 text-white font-heading font-bold uppercase tracking-widest hover:bg-white/5 transition-all skew-x-[-10deg]"
            >
              <span className="block skew-x-[10deg] flex items-center gap-2">
                Explore Programs
              </span>
            </NavLink>
          </div>

          <div ref={statsRef} className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-12 border-t border-white/10">
            {STATS.map((stat, index) => (
              <div key={index} className="text-center md:text-left">
                <div className="font-heading font-bold text-3xl md:text-4xl text-white mb-1">{stat.value}</div>
                <div className="text-xs uppercase tracking-wider text-gray-500 font-semibold">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Image */}
        <div ref={imageRef} className="relative hidden lg:block h-[800px]">
          <div className="absolute inset-0 z-10 bg-gradient-to-t from-brand-black via-transparent to-transparent" />
          <img 
            src="https://images.unsplash.com/photo-1593079831268-3381b0db4a77?q=80&w=1200&auto=format&fit=crop" 
            alt="Premium Gym Interior" 
            className="w-full h-full object-cover object-center clip-path-polygon opacity-90 grayscale hover:grayscale-0 transition-all duration-700"
            style={{ clipPath: 'polygon(10% 0, 100% 0, 100% 90%, 0% 100%)' }}
          />
          
          {/* Floating Element */}
          <div className="absolute top-1/4 -left-12 p-4 bg-brand-black/80 backdrop-blur-md border border-white/10 rounded-xl z-20 animate-bounce-slow">
             <div className="flex items-center gap-3">
               <div className="w-10 h-10 rounded-full bg-brand-neon flex items-center justify-center text-brand-black">
                 <Play fill="currentColor" size={16} />
               </div>
               <div>
                 <div className="text-xs text-gray-400 uppercase">Live Now</div>
                 <div className="font-bold text-white text-sm">HIIT Session</div>
               </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;