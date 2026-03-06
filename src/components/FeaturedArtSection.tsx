'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';
import { useRef } from 'react';

const featuredArt = {
  title: "The Lightbulb Moment",
  story: "In the darkness of constant load shedding, we find our brightest ideas. This piece captures the resilience of the Nigerian spirit - finding creativity despite the challenges.",
  artistNote: "EveryNEPA outage is an opportunity for introspection. We create because we must.",
  image: "/images/PAC-pic1.jpg",
};

export default function FeaturedArtSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);

  return (
    <section ref={ref} className="min-h-screen py-20 sm:py-32 px-4 sm:px-6 lg:px-20 relative overflow-hidden">
      <motion.div style={{ y }} className="absolute inset-0">
        <div className="absolute inset-0 purple-gradient opacity-90" />
      </motion.div>

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-pac-gold text-sm tracking-[0.3em] uppercase mb-4">
            Featured Artwork
          </p>
          <h2 className="font-playfair text-3xl sm:text-5xl lg:text-8xl font-bold">
            Ideas Never Sleep
          </h2>
        </motion.div>

        <motion.div
          style={{ opacity }}
          className="relative"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative aspect-[16/9] lg:aspect-[21/9] overflow-hidden rounded-xl"
          >
            <Image
              src={featuredArt.image}
              alt={featuredArt.title}
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-pac-dark via-pac-dark/50 to-transparent" />
            
            <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-8 lg:p-16">
              <div className="max-w-3xl">
                <h3 className="font-playfair text-2xl sm:text-4xl lg:text-6xl font-bold mb-4 sm:mb-6">
                  {featuredArt.title}
                </h3>
                <p className="text-pac-gray text-lg lg:text-xl leading-relaxed mb-4">
                  {featuredArt.story}
                </p>
                <p className="text-pac-gold italic text-sm tracking-wider">
                  — {featuredArt.artistNote}
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
