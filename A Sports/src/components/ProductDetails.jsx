import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useAppContext } from '../context/AppContext';

gsap.registerPlugin(ScrollTrigger);

const featuredProduct = {
  id: 99,
  name: "Apex Core V2",
  price: "$249.99",
  category: "Tech",
  image: "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b0?w=500&q=80"
};

const ProductDetails = () => {
  const containerRef = useRef(null);
  const { addToCart, setIsCartOpen } = useAppContext();

  useEffect(() => {
    const el = containerRef.current;
    gsap.fromTo(el.querySelectorAll('.detail-stagger'), 
      { opacity: 0, y: 50 },
      {
        opacity: 1, 
        y: 0,
        stagger: 0.2,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 70%',
        }
      }
    );
  }, []);

  const handleAddToCart = () => {
    addToCart(featuredProduct);
  };

  return (
    <section 
      ref={containerRef}
      id="product-details" 
      className="min-h-screen flex items-center justify-end py-20"
    >
      {/* Left side empty to let 3D model slide in from GSAP scroll trigger */}
      <div className="hidden md:block w-1/2"></div>
      
      <div className="w-full md:w-1/2 flex flex-col gap-8 z-10 pointer-events-auto bg-glassBg p-10 backdrop-blur-md rounded-2xl border border-white/5">
        <p className="detail-stagger text-xs font-bold text-neonBlue tracking-widest uppercase">Featured Product</p>
        <h2 className="detail-stagger text-4xl md:text-5xl font-black text-white uppercase tracking-tight font-orbitron">
          Apex Core <span className="text-neonCrimson drop-shadow-[0_0_10px_rgba(255,0,60,0.8)]">V2</span>
        </h2>
        
        <p className="detail-stagger text-gray-300 text-lg leading-relaxed">
          The ultimate cyber-athletic orb designed for high-gravity environments. 
          Its responsive smart-core dynamically adjusts mass and grip based on your performance metrics.
        </p>

        <ul className="detail-stagger flex flex-col gap-4">
          {[
            "Adaptive mass shifting technology",
            "Quantum-grip surface texturing",
            "Real-time telemetry sync over neural link",
            "Carbon-nano composite shell — 3× stronger"
          ].map((feat, i) => (
            <li key={i} className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-neonBlue shadow-[0_0_8px_#00f3ff] flex-shrink-0"></span>
              <span className="text-gray-200">{feat}</span>
            </li>
          ))}
        </ul>

        <div className="detail-stagger flex items-center gap-6 mt-6 flex-wrap">
          <span className="text-4xl font-black text-white font-orbitron">$249.99</span>
          <div className="flex gap-3">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleAddToCart}
              className="px-8 py-3 bg-neonCrimson text-white font-bold uppercase tracking-wider rounded shadow-[0_0_15px_rgba(255,0,60,0.5)] hover:shadow-[0_0_25px_rgba(255,0,60,0.8)] transition-all"
            >
              Add to Cart
            </motion.button>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => { handleAddToCart(); setIsCartOpen(true); }}
              className="px-8 py-3 bg-transparent border border-white/20 text-white font-bold uppercase tracking-wider rounded hover:border-neonBlue hover:text-neonBlue transition-all"
            >
              Buy Now
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductDetails;

