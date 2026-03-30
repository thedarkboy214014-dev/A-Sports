import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Trash2, Plus, Minus } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const CartSidebar = () => {
  const { isCartOpen, setIsCartOpen, cartItems, cartTotal, updateQuantity, removeFromCart } = useAppContext();

  return (
    <AnimatePresence>
      {isCartOpen && (
        <div className="fixed inset-0 z-[100] flex justify-end pointer-events-auto">
          {/* Backdrop */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="absolute inset-0 bg-darkBg/60 backdrop-blur-sm"
          />

          {/* Sidebar */}
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="relative w-full max-w-md h-full bg-darkBg/90 border-l border-white/10 backdrop-blur-3xl shadow-[-20px_0_40px_rgba(0,243,255,0.05)] flex flex-col pt-6 pb-8"
          >
            <div className="px-8 pb-6 border-b border-white/10 flex justify-between items-center">
              <h2 className="text-2xl font-orbitron font-bold text-white tracking-widest">
                YOUR <span className="text-neonBlue">GEAR</span>
              </h2>
              <button 
                onClick={() => setIsCartOpen(false)}
                className="text-gray-400 hover:text-white transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto px-8 py-6 flex flex-col gap-6">
              {cartItems.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-gray-500 gap-4">
                  <span className="text-sm font-semibold uppercase tracking-widest text-center">
                    Your portal is empty.<br/>Acquire some next-gen gear.
                  </span>
                </div>
              ) : (
                cartItems.map((item) => (
                  <div key={item.id} className="flex gap-4 items-center p-3 bg-white/5 border border-white/5 rounded-xl group hover:border-neonBlue/50 transition-colors">
                    <div className="w-20 h-20 rounded-lg overflow-hidden flex-shrink-0">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    
                    <div className="flex-1 flex flex-col justify-center">
                      <h4 className="font-bold text-white leading-tight mb-1">{item.name}</h4>
                      <div className="text-neonBlue text-sm font-semibold">{item.price}</div>
                    </div>

                    <div className="flex flex-col items-center gap-2">
                      <div className="flex items-center gap-2 bg-darkBg border border-white/10 rounded-full px-2 py-1">
                        <button onClick={() => updateQuantity(item.id, -1)} className="text-gray-400 hover:text-white transition-colors">
                          <Minus size={14} />
                        </button>
                        <span className="text-sm font-bold w-4 text-center">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, 1)} className="text-gray-400 hover:text-white transition-colors">
                          <Plus size={14} />
                        </button>
                      </div>
                      <button 
                        onClick={() => removeFromCart(item.id)}
                        className="text-gray-500 hover:text-neonCrimson transition-colors"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            <div className="px-8 pt-6 border-t border-white/10 mt-auto">
              <div className="flex justify-between items-center mb-6">
                <span className="text-gray-400 font-semibold tracking-widest uppercase text-sm">Total</span>
                <span className="text-2xl font-bold font-orbitron text-white">
                  ${cartTotal.toFixed(2)}
                </span>
              </div>
              <button 
                disabled={cartItems.length === 0}
                className="w-full py-4 bg-neonBlue text-darkBg font-bold uppercase tracking-widest rounded-lg hover:bg-white transition-colors hover:shadow-[0_0_15px_#00f3ff] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-neonBlue disabled:hover:shadow-none"
              >
                Proceed to Checkout
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default CartSidebar;
