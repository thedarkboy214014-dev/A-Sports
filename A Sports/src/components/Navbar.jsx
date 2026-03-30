import React from 'react';
import { ShoppingCart, Menu, Search, User } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAppContext } from '../context/AppContext';

const Navbar = () => {
  const { cartCount, setIsCartOpen, setIsAuthModalOpen, user } = useAppContext();

  return (
    <motion.nav 
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed top-0 left-0 w-full z-50 glassmorphism px-8 py-4 flex justify-between items-center"
    >
      <div className="flex items-center gap-3">
        <span className="text-4xl font-audiowide bg-clip-text text-transparent bg-gradient-to-tr from-neonBlue to-neonCrimson drop-shadow-[0_0_10px_rgba(0,243,255,0.8)]">
          A
        </span>
        <span className="text-xl mt-1 font-orbitron font-extrabold tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">
          SPORTS
        </span>
      </div>

      <div className="hidden md:flex gap-8 text-sm uppercase tracking-widest font-semibold text-gray-300">
        <a href="#home" className="hover:text-neonBlue transition-colors duration-300">Sneakers</a>
        <a href="#equipment" className="hover:text-neonBlue transition-colors duration-300">Equipment</a>
        <a href="#apparel" className="hover:text-neonBlue transition-colors duration-300">Apparel</a>
        <a href="#about" className="hover:text-neonBlue transition-colors duration-300">About</a>
      </div>

      <div className="flex gap-4 items-center">
        <button className="text-gray-300 hover:text-neonBlue transition-colors duration-300">
          <Search size={20} />
        </button>
        
        <button 
          onClick={() => setIsAuthModalOpen(true)}
          className="text-gray-300 hover:text-neonBlue transition-colors duration-300 flex items-center gap-2"
        >
          <User size={20} />
          {user && <span className="hidden md:inline text-xs font-bold uppercase tracking-widest text-neonBlue">{user.name}</span>}
        </button>

        <button 
          onClick={() => setIsCartOpen(true)}
          className="text-gray-300 hover:text-neonCrimson transition-colors duration-300 relative"
        >
          <ShoppingCart size={20} />
          {cartCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-neonCrimson text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold shadow-[0_0_10px_#ff003c]">
              {cartCount}
            </span>
          )}
        </button>
        <button className="md:hidden text-gray-300 hover:text-neonBlue transition-colors duration-300 ml-4">
          <Menu size={24} />
        </button>
      </div>
    </motion.nav>
  );
};

export default Navbar;
