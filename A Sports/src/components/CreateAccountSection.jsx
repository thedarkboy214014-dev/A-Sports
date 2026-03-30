import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Shield, Star, Truck } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const perks = [
  { icon: Zap,    title: "Early Access",    desc: "Get drops before anyone else" },
  { icon: Shield, title: "Member Pricing",  desc: "Up to 30% off all gear" },
  { icon: Star,   title: "Loyalty Points",  desc: "Earn rewards with every buy" },
  { icon: Truck,  title: "Free Shipping",   desc: "On all orders over $99" },
];

const CreateAccountSection = () => {
  const { setIsAuthModalOpen, user } = useAppContext();

  return (
    <section id="create-account" className="py-24 z-10 pointer-events-auto">
      {/* Glow backdrop */}
      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-glassBg backdrop-blur-md p-12 md:p-20 text-center">
        {/* Background neon radial glow */}
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[500px] h-[500px] rounded-full bg-neonBlue/10 blur-[100px] pointer-events-none" />
        <div className="absolute -bottom-32 left-1/2 -translate-x-1/2 w-[400px] h-[400px] rounded-full bg-neonCrimson/10 blur-[100px] pointer-events-none" />

        {/* Neon top stripe */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-neonBlue via-purple-500 to-neonCrimson" />

        {user ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="flex flex-col items-center gap-4"
          >
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-neonBlue to-neonCrimson flex items-center justify-center text-darkBg text-3xl font-audiowide font-bold">
              {user.name.charAt(0).toUpperCase()}
            </div>
            <h2 className="text-3xl font-orbitron font-black text-white">
              Welcome back, <span className="text-neonBlue">{user.name}</span>!
            </h2>
            <p className="text-gray-400 max-w-md">You're part of the A Sports elite network. Enjoy exclusive member perks on every purchase.</p>
          </motion.div>
        ) : (
          <>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-xs font-bold uppercase tracking-widest text-neonCrimson mb-4"
            >
              Membership
            </motion.p>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-6xl font-black uppercase tracking-tight text-white mb-6 font-orbitron"
            >
              Join The <span className="text-transparent bg-clip-text bg-gradient-to-r from-neonBlue to-neonCrimson">Elite</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-gray-400 text-lg max-w-xl mx-auto mb-12"
            >
              Create your free A Sports account and unlock exclusive member benefits, early product drops, and personalized performance stats.
            </motion.p>

            {/* Perks */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
              {perks.map(({ icon: Icon, title, desc }, idx) => (
                <motion.div
                  key={title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="flex flex-col items-center gap-3 p-6 rounded-2xl bg-white/5 border border-white/5 hover:border-neonBlue/40 transition-colors group"
                >
                  <div className="w-12 h-12 rounded-xl bg-neonBlue/10 border border-neonBlue/20 flex items-center justify-center group-hover:bg-neonBlue/20 transition-colors">
                    <Icon size={22} className="text-neonBlue" />
                  </div>
                  <p className="font-bold text-white text-sm">{title}</p>
                  <p className="text-xs text-gray-500 text-center">{desc}</p>
                </motion.div>
              ))}
            </div>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="flex flex-wrap justify-center gap-4"
            >
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(0,243,255,0.5)" }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsAuthModalOpen(true)}
                className="px-12 py-5 bg-neonBlue text-darkBg font-black uppercase tracking-widest rounded-xl text-lg hover:bg-white transition-all"
              >
                Create Free Account
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsAuthModalOpen(true)}
                className="px-12 py-5 bg-transparent border-2 border-white/20 text-white font-bold uppercase tracking-widest rounded-xl text-lg hover:border-white transition-all"
              >
                Sign In
              </motion.button>
            </motion.div>
          </>
        )}
      </div>
    </section>
  );
};

export default CreateAccountSection;
