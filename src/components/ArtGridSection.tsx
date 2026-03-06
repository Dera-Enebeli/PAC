'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

const artSeries = [
  {
    id: 1,
    title: "NEPA Series",
    description: "Power, outage, and resilience",
    image: "/images/PAC-pic3.jpg",
  },
  {
    id: 2,
    title: "Street Series",
    description: "Urban life in Lagos",
    image: "/images/PAC-pic4.jpg",
  },
  {
    id: 3,
    title: "Human Emotion",
    description: "Feelings we can't express",
    image: "/images/PAC-pic5.jpeg",
  },
  {
    id: 4,
    title: "Satire",
    description: "Laughter through art",
    image: "/images/PAC-pic6.jpeg",
  },
  {
    id: 5,
    title: "Urban Life",
    description: "City stories",
    image: "/images/PAC-pic7.jpeg",
  },
  {
    id: 6,
    title: "Culture",
    description: "Our roots, our pride",
    image: "/images/PAC-pic1.jpg",
  },
];

export default function ArtGridSection() {
  return (
    <section className="min-h-screen py-20 sm:py-32 px-4 sm:px-6 lg:px-20">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h2 className="font-playfair text-3xl sm:text-5xl lg:text-7xl font-bold mb-6">
            Creative Series
          </h2>
          <p className="text-pac-gray text-xl max-w-2xl">
            Explore our collections that capture the essence of Nigerian street culture 
            and modern life.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {artSeries.map((art, index) => (
            <motion.div
              key={art.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02 }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-lg mb-4">
                <Image
                  src={art.image}
                  alt={art.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110 group-hover:rotate-1"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-pac-purple/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <p className="text-pac-gold text-sm tracking-wider uppercase">
                    {art.description}
                  </p>
                </div>
              </div>
              <h3 className="font-playfair text-2xl font-semibold group-hover:text-pac-gold transition-colors">
                {art.title}
              </h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
