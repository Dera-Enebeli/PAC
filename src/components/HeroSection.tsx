'use client';

import { motion } from 'framer-motion';

export default function HeroSection() {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden px-4 sm:px-6 lg:px-20">
      <div className="absolute inset-0 purple-gradient opacity-90" />
      
      <div className="grid lg:grid-cols-12 gap-12 items-center w-full max-w-7xl mx-auto relative z-10">
        <div className="lg:col-span-4 text-left">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h2 className="text-2xl lg:text-3xl font-playfair tracking-wider mb-2 text-pac-gold">
              PAC
            </h2>
            <p className="text-pac-gray text-sm tracking-[0.3em] uppercase">
              Pentecost Art Club
            </p>
          </motion.div>
        </div>

        <div className="lg:col-span-8 text-center lg:text-left">
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="font-playfair text-4xl sm:text-5xl lg:text-8xl font-bold leading-[0.95] mb-6 sm:mb-8"
          >
            Where Culture
            <br />
            <span className="gradient-text">Becomes Art.</span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-pac-gray text-lg lg:text-xl max-w-xl mb-10 leading-relaxed"
          >
            Pentecost Art Club transforms everyday experiences into powerful visual storytelling.
          </motion.p>
          
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            className="gold-gradient text-pac-dark font-semibold px-10 py-4 text-lg rounded-full hover:shadow-[0_0_30px_rgba(255,179,71,0.5)] transition-all duration-300"
          >
            Explore the Art
          </motion.button>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.5 }}
        className="absolute right-[-5%] lg:right-[5%] bottom-[10%] lg:bottom-[20%] w-64 h-64 lg:w-96 lg:h-96"
      >
        <motion.div
          animate={{ y: [-15, 15, -15] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="w-full h-full"
        >
          <div className="w-full h-full rounded-full bg-gradient-to-br from-pac-gold/30 to-pac-purple-lighter/50 backdrop-blur-sm animate-pulse-glow flex items-center justify-center">
            <div className="text-center">
              <svg width="80" height="100" viewBox="0 0 80 100" fill="none" className="mx-auto mb-2">
                <path d="M40 5C40 5 20 25 20 45C20 58.2543 30.7457 69 44 69C50.6174 69 56.1602 66.7078 60 62.7417C60 62.7417 60 95 60 95H20C8.9543 95 0 86.0457 0 75C0 58.5 15 45 40 5Z" fill="#FFB347"/>
                <ellipse cx="40" cy="45" rx="18" ry="18" fill="#F6A623"/>
                <circle cx="32" cy="40" r="3" fill="#1E1E1E"/>
                <circle cx="48" cy="40" r="3" fill="#1E1E1E"/>
                <path d="M30 52C32 55 36 57 40 57C44 57 48 55 50 52" stroke="#1E1E1E" strokeWidth="3" strokeLinecap="round"/>
              </svg>
              <p className="text-pac-gold text-sm tracking-widest uppercase">Ideas</p>
            </div>
          </div>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-pac-gray text-sm tracking-widest"
        >
          SCROLL
        </motion.div>
      </motion.div>
    </section>
  );
}
