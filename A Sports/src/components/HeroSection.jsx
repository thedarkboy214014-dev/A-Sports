import React from 'react';
import { motion } from 'framer-motion';
import { useAppContext } from '../context/AppContext';

const HeroSection = () => {
  const { setIsAuthModalOpen } = useAppContext();

  return (
    <section className="min-h-screen flex items-center pt-20" id="hero-section">
      <div className="w-full md:w-1/2 flex flex-col gap-6 z-10 pointer-events-auto">

        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-neonBlue border border-neonBlue/40 bg-neonBlue/5 px-4 py-2 rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-neonBlue animate-pulse"></span>
            A Sports — Next Generation Collection
          </span>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-6xl md:text-8xl font-black uppercase tracking-tighter leading-none"
        >
          Unleash <br />
          <span className="font-audiowide text-transparent bg-clip-text bg-gradient-to-r from-neonBlue via-purple-400 to-neonCrimson drop-shadow-[0_0_15px_rgba(0,243,255,0.5)]">
            The Future
          </span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg md:text-xl text-gray-400 font-light max-w-md"
        >
          Elevate your game with next-generation sports gear engineered with advanced cyber-athletics tech. Performance redefined.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-4 flex flex-wrap gap-4"
        >
          <motion.button 
            whileHover={{ scale: 1.05, boxShadow: "0 0 25px rgba(0, 243, 255, 0.6)" }}
            whileTap={{ scale: 0.95 }}
            onClick={() => document.getElementById('product-grid')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-8 py-4 bg-transparent border-2 border-neonBlue text-neonBlue font-semibold uppercase tracking-widest rounded-none relative overflow-hidden group"
          >
            <span className="relative z-10 group-hover:text-darkBg transition-colors duration-300">
              Explore Collection
            </span>
            <div className="absolute inset-0 bg-neonBlue transform scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300 z-0"></div>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05, boxShadow: "0 0 25px rgba(255, 0, 60, 0.5)" }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsAuthModalOpen(true)}
            className="px-8 py-4 bg-neonCrimson text-white font-semibold uppercase tracking-widest rounded-none hover:bg-white hover:text-darkBg transition-all duration-300"
          >
            Create Account
          </motion.button>
        </motion.div>

        {/* Social proof */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="flex items-center gap-4 mt-2 text-sm text-gray-500"
        >
          <div className="flex -space-x-2">
            {['a','b','c','d'].map(k => (
              <div key={k} className="w-8 h-8 rounded-full border-2 border-darkBg bg-gradient-to-br from-neonBlue/40 to-neonCrimson/40"></div>
            ))}
          </div>
          <span><strong className="text-gray-300">12k+</strong> elite athletes trust A Sports</span>
        </motion.div>
      </div>
      
      {/* Spacer for 3D object */}
      <div className="hidden md:block w-1/2"></div>
    </section>
  );
};

export default HeroSection;
