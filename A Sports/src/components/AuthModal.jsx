import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const AuthModal = () => {
  const { isAuthModalOpen, setIsAuthModalOpen, setUser } = useAppContext();
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  
  const handleSubmit = (e) => {
    e.preventDefault();
    if (isLogin) {
      setUser({ name: formData.email.split('@')[0] });
    } else {
      setUser({ name: formData.name });
    }
    setIsAuthModalOpen(false);
  };

  return (
    <AnimatePresence>
      {isAuthModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center pointer-events-auto">
          {/* Backdrop */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsAuthModalOpen(false)}
            className="absolute inset-0 bg-darkBg/80 backdrop-blur-md"
          />

          {/* Modal Content */}
          <motion.div 
            initial={{ scale: 0.9, y: 30, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.9, y: 30, opacity: 0 }}
            className="relative bg-glassBg border border-white/10 p-8 rounded-2xl w-full max-w-md shadow-[0_0_30px_rgba(0,243,255,0.1)] overflow-hidden"
          >
            {/* Neon Top Bar */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-neonBlue to-neonCrimson" />
            
            <button 
              onClick={() => setIsAuthModalOpen(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
            >
              <X size={24} />
            </button>

            <h2 className="text-3xl font-orbitron font-bold mb-6 text-white text-center">
              {isLogin ? 'ACCESS PORTAL' : 'INITIALIZE ACCOUNT'}
            </h2>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              {!isLogin && (
                <div className="flex flex-col gap-1">
                  <label className="text-xs uppercase tracking-widest text-neonBlue font-semibold">Username</label>
                  <input 
                    type="text" 
                    required
                    value={formData.name}
                    onChange={e => setFormData({...formData, name: e.target.value})}
                    className="bg-white/5 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-neonBlue transition-colors"
                  />
                </div>
              )}
              <div className="flex flex-col gap-1">
                <label className="text-xs uppercase tracking-widest text-neonBlue font-semibold">Email Override</label>
                <input 
                  type="email" 
                  required
                  value={formData.email}
                  onChange={e => setFormData({...formData, email: e.target.value})}
                  className="bg-white/5 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-neonBlue transition-colors"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-xs uppercase tracking-widest text-neonBlue font-semibold">Security Key</label>
                <input 
                  type="password" 
                  required
                  value={formData.password}
                  onChange={e => setFormData({...formData, password: e.target.value})}
                  className="bg-white/5 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-neonBlue transition-colors"
                />
              </div>

              <button 
                type="submit"
                className="mt-4 py-4 bg-neonBlue text-darkBg font-bold uppercase tracking-widest rounded-lg hover:bg-white transition-colors hover:shadow-[0_0_15px_#00f3ff]"
              >
                {isLogin ? 'Authenticate' : 'Construct'}
              </button>
            </form>

            <div className="mt-6 text-center text-sm text-gray-400">
              {isLogin ? "Don't have an account? " : "Already initialized? "}
              <button 
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  setIsLogin(!isLogin);
                }}
                className="text-neonCrimson hover:text-white transition-colors font-bold uppercase tracking-widest ml-1"
              >
                {isLogin ? 'Create One' : 'Log In'}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default AuthModal;
