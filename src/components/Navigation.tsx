'use client';

import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import Image from 'next/image';
import { useState } from 'react';

const navItems = ['Philosophy', 'Series', 'Process', 'Featured', 'Community'];

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 50);
    if (latest > 50) setMobileMenuOpen(false);
  });

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-pac-dark/95 backdrop-blur-md py-4' 
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-20 flex items-center justify-between">
        <motion.a
          href="#"
          className="z-50"
          whileHover={{ scale: 1.05 }}
        >
          <Image
            src="/images/PAC-logo.jpeg"
            alt="PAC - Pentecost Art Club"
            width={60}
            height={60}
            className={`w-12 h-12 sm:w-14 sm:h-14 object-contain rounded-lg transition-all duration-300 ${
              isScrolled ? 'brightness-100' : 'brightness-90 drop-shadow-[0_0_8px_rgba(255,179,71,0.3)]'
            }`}
          />
        </motion.a>

        <div className="hidden lg:flex items-center gap-8">
          {navItems.map((item) => (
            <motion.a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-pac-gray hover:text-pac-white transition-colors text-sm tracking-wider uppercase"
              whileHover={{ y: -2 }}
            >
              {item}
            </motion.a>
          ))}
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="lg:hidden text-pac-white z-50 p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round"/>
            </svg>
          ) : (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 12H21M3 6H21M3 18H21" strokeLinecap="round"/>
            </svg>
          )}
        </motion.button>

        <motion.div
          initial={false}
          animate={{ 
            opacity: mobileMenuOpen ? 1 : 0,
            x: mobileMenuOpen ? 0 : '100%'
          }}
          transition={{ duration: 0.3 }}
          className="lg:hidden fixed inset-0 bg-pac-dark/98 backdrop-blur-md pt-24 px-6 flex flex-col items-center gap-8"
          style={{ pointerEvents: mobileMenuOpen ? 'auto' : 'none' }}
        >
          {navItems.map((item, index) => (
            <motion.a
              key={item}
              href={`#${item.toLowerCase()}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ 
                opacity: mobileMenuOpen ? 1 : 0,
                y: mobileMenuOpen ? 0 : 20
              }}
              transition={{ delay: index * 0.1 }}
              className="text-pac-white text-2xl font-playfair hover:text-pac-gold transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              {item}
            </motion.a>
          ))}
        </motion.div>
      </div>
    </motion.nav>
  );
}
