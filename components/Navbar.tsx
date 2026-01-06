
import React from 'react';
import { motion } from 'framer-motion';

interface NavbarProps {
  onNavigate: (page: string) => void;
  activePage: string;
}

export const Navbar: React.FC<NavbarProps> = ({ onNavigate, activePage }) => {
  const navItems = ['contact'];

  return (
    <nav className="fixed top-0 left-0 w-full p-8 md:p-12 flex justify-between items-center z-50 mix-blend-difference text-white">
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        onClick={() => onNavigate('home')}
        className="text-3xl font-serif italic cursor-pointer select-none"
      >
        Brett White Photography
      </motion.div>

      <div className="flex gap-8 md:gap-12 text-[11px] uppercase tracking-[0.2em] font-light">
        {navItems.map((item, idx) => (
          <motion.button
            key={item}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 * idx }}
            onClick={() => onNavigate(item)}
            className={`hover:opacity-50 transition-opacity relative pb-1 ${
              activePage === item ? 'opacity-100' : 'opacity-60'
            }`}
          >
            {item}
            {activePage === item && (
              <motion.div 
                layoutId="navUnderline"
                className="absolute bottom-0 left-0 w-full h-[1px] bg-white"
              />
            )}
          </motion.button>
        ))}
      </div>
    </nav>
  );
};
