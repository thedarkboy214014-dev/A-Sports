import React from 'react';
import { Instagram, Twitter, Youtube } from 'lucide-react';

const Footer = () => (
  <footer className="pt-16 pb-8 border-t border-white/5 z-10 pointer-events-auto">
    <div className="flex flex-col md:flex-row justify-between gap-12 mb-12">
      {/* Brand */}
      <div className="flex flex-col gap-4 max-w-xs">
        <div className="flex items-center gap-3">
          <span className="text-4xl font-audiowide bg-clip-text text-transparent bg-gradient-to-tr from-neonBlue to-neonCrimson">A</span>
          <span className="text-xl font-orbitron font-extrabold tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">SPORTS</span>
        </div>
        <p className="text-gray-500 text-sm leading-relaxed">Next-generation sports equipment for athletes who demand more. Engineered for the future.</p>
        <div className="flex gap-4 mt-2">
          {[Instagram, Twitter, Youtube].map((Icon, i) => (
            <button key={i} className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:text-neonBlue hover:border-neonBlue/50 transition-colors">
              <Icon size={16} />
            </button>
          ))}
        </div>
      </div>

      {/* Links */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-neonBlue mb-4">Shop</p>
          {['Sneakers', 'Apparel', 'Equipment', 'Accessories', 'Tech'].map(l => (
            <a key={l} href="#" className="block text-gray-500 hover:text-white text-sm mt-2 transition-colors">{l}</a>
          ))}
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-neonBlue mb-4">Company</p>
          {['About Us', 'Careers', 'Press', 'Sustainability', 'Blog'].map(l => (
            <a key={l} href="#" className="block text-gray-500 hover:text-white text-sm mt-2 transition-colors">{l}</a>
          ))}
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-neonBlue mb-4">Support</p>
          {['Contact', 'FAQs', 'Returns', 'Sizing Guide', 'Track Order'].map(l => (
            <a key={l} href="#" className="block text-gray-500 hover:text-white text-sm mt-2 transition-colors">{l}</a>
          ))}
        </div>
      </div>
    </div>

    <div className="border-t border-white/5 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-600">
      <p>© 2026 A Sports. All rights reserved.</p>
      <div className="flex gap-6">
        {['Privacy Policy', 'Terms of Service', 'Cookie Preferences'].map(t => (
          <a key={t} href="#" className="hover:text-gray-400 transition-colors">{t}</a>
        ))}
      </div>
    </div>
  </footer>
);

export default Footer;
