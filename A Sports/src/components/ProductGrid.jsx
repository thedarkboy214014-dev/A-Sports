import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const items = [
  { id: 1, name: "NeonX Sneakers", price: "$189.00", category: "Footwear", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80" },
  { id: 2, name: "Quantum Jacket", price: "$125.00", category: "Apparel", image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500&q=80" },
  { id: 3, name: "Aero Visor", price: "$45.00", category: "Accessories", image: "https://images.unsplash.com/photo-1589831377283-33cb1cc6ba5a?w=500&q=80" },
  { id: 4, name: "Pulse Tracker", price: "$210.00", category: "Tech", image: "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b0?w=500&q=80" },
  { id: 5, name: "Cyber Dumbbells", price: "$85.00", category: "Equipment", image: "https://images.unsplash.com/photo-1586401100295-7a8096fd231a?w=500&q=80" },
  { id: 6, name: "Holo Gym Bag", price: "$95.00", category: "Accessories", image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&q=80" },
  { id: 7, name: "Velocity Cleats", price: "$240.00", category: "Footwear", image: "https://images.unsplash.com/photo-1511556820780-d912e42b4980?w=500&q=80" },
  { id: 8, name: "A-Sports Basketball", price: "$65.00", category: "Equipment", image: "https://images.unsplash.com/photo-1519861531473-920026eca0bc?w=500&q=80" },
];

const ProductGrid = () => {
  const { addToCart } = useAppContext();

  return (
    <section className="py-24 z-10 pointer-events-auto" id="product-grid">
      <div className="flex justify-between items-end mb-12">
        <h3 className="text-3xl md:text-5xl font-black uppercase text-white tracking-widest font-orbitron">
          Trending <span className="text-neonBlue">Gear</span>
        </h3>
        <button className="text-sm font-bold uppercase tracking-widest text-gray-400 hover:text-white transition-colors border-b border-transparent hover:border-white">
          View All
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {items.map((item, idx) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: (idx % 4) * 0.1 }}
            whileHover={{ y: -10 }}
            className="group relative rounded-xl bg-glassBg border border-white/5 overflow-hidden flex flex-col"
          >
            {/* Subtle 3D-like hover scaling applied to image */}
            <div className="h-64 overflow-hidden p-6 flex justify-center items-center relative cursor-pointer">
              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-darkBg/90 z-10"></div>
              <motion.img 
                src={item.image} 
                alt={item.name} 
                className="w-full h-full object-cover rounded-lg rotate-12 group-hover:rotate-0 transition-transform duration-500 z-0 grayscale group-hover:grayscale-0 group-hover:scale-110"
              />
            </div>
            
            <div className="p-6 pt-0 relative z-20 flex flex-col gap-2">
              <p className="text-xs font-bold text-neonBlue tracking-widest uppercase">{item.category}</p>
              <h4 className="text-xl font-bold text-white leading-tight">{item.name}</h4>
              <div className="flex justify-between items-center mt-4">
                <span className="text-lg font-light text-gray-300 font-orbitron">{item.price}</span>
                <button 
                  onClick={(e) => { e.stopPropagation(); addToCart(item); }}
                  className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-neonBlue group-hover:text-darkBg transition-colors"
                >
                  <ShoppingCart size={16} />
                </button>
              </div>
            </div>
            
            {/* Neon highlight on hover */}
            <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-neonBlue to-neonCrimson transform scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-500 ease-out z-30"></div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default ProductGrid;
