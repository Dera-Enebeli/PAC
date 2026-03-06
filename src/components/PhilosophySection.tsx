'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

export default function PhilosophySection() {
  return (
    <section className="min-h-screen py-20 sm:py-32 px-4 sm:px-6 lg:px-20 relative">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="font-playfair text-3xl sm:text-4xl lg:text-7xl font-bold leading-tight mb-8 lg:mb-12">
              Art isn&apos;t just decoration.
              <br />
              <span className="text-pac-gold">It&apos;s expression.</span>
              <br />
              It&apos;s commentary.
              <br />
              It&apos;s culture.
            </h2>
            <p className="text-pac-gray text-xl leading-relaxed max-w-lg">
              PAC creates visual stories inspired by everyday life. We capture moments where 
              culture, creativity, and reality meet.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="relative"
          >
            <motion.div
              animate={{ y: [-10, 10, -10] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              className="relative z-10"
            >
              <div className="aspect-[4/5] relative overflow-hidden rounded-lg">
                <Image
                  src="/images/PAC-pic1.jpg"
                  alt="Art piece"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-pac-purple/50 to-transparent" />
              </div>
            </motion.div>
            
            <motion.div
              animate={{ y: [15, -15, 15], rotate: [0, 3, 0] }}
              transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute -bottom-10 -left-10 w-40 h-40 lg:w-56 lg:h-56 z-20"
            >
              <div className="w-full h-full rounded-lg overflow-hidden border-2 border-pac-gold/30">
                <Image
                  src="/images/PAC-pic2.jpg"
                  alt="Art piece"
                  fill
                  className="object-cover"
                />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
