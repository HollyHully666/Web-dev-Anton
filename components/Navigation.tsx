'use client';

import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = ['Главная', 'О себе', 'Услуги', 'Портфолио', 'Контакты'];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'glass-effect py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="text-2xl font-bold gradient-text"
        >
          ANTON WEB DEV
        </motion.div>
        
        <div className="hidden md:flex items-center gap-8">
          {['Главная', 'О себе', 'Услуги', 'Портфолио', 'Контакты'].map((item, i) => {
            const href = item === 'Главная' ? '#home' : 
                        item === 'О себе' ? '#о-себе' :
                        item === 'Услуги' ? '#услуги' :
                        item === 'Портфолио' ? '#портфолио' :
                        '#контакты';
            return (
              <motion.a
                key={item}
                href={href}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ scale: 1.1 }}
                className="text-sm font-medium hover:text-purple-400 transition-colors"
              >
                {item}
              </motion.a>
            );
          })}
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => document.getElementById('контакты')?.scrollIntoView({ behavior: 'smooth' })}
          className="hidden md:block px-6 py-2 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold"
        >
          Начать проект
        </motion.button>
      </div>
    </motion.nav>
  );
}
