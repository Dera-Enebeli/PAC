'use client';

import { motion } from 'framer-motion';

export default function CommunitySection() {
  return (
    <section className="min-h-[80vh] py-20 sm:py-32 px-4 sm:px-6 lg:px-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-pac-dark/50" />
      
      <div className="max-w-4xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <p className="text-pac-gold text-sm tracking-[0.3em] uppercase mb-6">
            Join the Movement
          </p>
          <h2 className="font-playfair text-3xl sm:text-5xl lg:text-7xl font-bold mb-6 sm:mb-8 leading-tight">
            Creativity grows
            <br />
            in <span className="gradient-text">community.</span>
          </h2>
          <p className="text-pac-gray text-lg sm:text-xl lg:text-2xl leading-relaxed mb-8 sm:mb-12 max-w-2xl mx-auto">
            Join PAC and experience art differently. Submit your work, collaborate 
            with fellow creatives, and be part of something bigger.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className="gold-gradient text-pac-dark font-semibold px-10 py-4 text-lg rounded-full hover:shadow-[0_0_30px_rgba(255,179,71,0.5)] transition-all duration-300"
            >
              Submit Art
            </motion.button>
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className="border-2 border-pac-white text-pac-white font-semibold px-10 py-4 text-lg rounded-full hover:bg-pac-white hover:text-pac-purple transition-all duration-300"
            >
              Join the Community
            </motion.button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          viewport={{ once: true }}
          className="mt-20 flex items-center justify-center gap-8"
        >
          <div className="text-center">
            <p className="font-playfair text-5xl lg:text-7xl font-bold text-pac-gold">500+</p>
            <p className="text-pac-gray mt-2">Artists</p>
          </div>
          <div className="w-px h-16 bg-pac-gray/30" />
          <div className="text-center">
            <p className="font-playfair text-5xl lg:text-7xl font-bold text-pac-gold">1K+</p>
            <p className="text-pac-gray mt-2">Artworks</p>
          </div>
          <div className="w-px h-16 bg-pac-gray/30" />
          <div className="text-center">
            <p className="font-playfair text-5xl lg:text-7xl font-bold text-pac-gold">50+</p>
            <p className="text-pac-gray mt-2">Countries</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
