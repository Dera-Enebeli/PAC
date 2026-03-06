'use client';

import { motion } from 'framer-motion';

const steps = [
  {
    number: "01",
    title: "Observe",
    description: "We watch the world around us, finding stories in everyday moments.",
  },
  {
    number: "02",
    title: "Imagine",
    description: "We paint pictures in our minds, visualizing the untold narratives.",
  },
  {
    number: "03",
    title: "Design",
    description: "We craft with purpose, blending culture with contemporary vision.",
  },
  {
    number: "04",
    title: "Inspire",
    description: "We share our vision, sparking conversations through art.",
  },
];

export default function ProcessSection() {
  return (
    <section className="min-h-screen py-20 sm:py-32 px-4 sm:px-6 lg:px-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-pac-dark/30" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >
          <h2 className="font-playfair text-5xl lg:text-7xl font-bold mb-6">
            The Creative <span className="text-pac-gold">Process</span>
          </h2>
          <p className="text-pac-gray text-xl max-w-2xl mx-auto">
            How we transform ideas into impactful visual stories.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              viewport={{ once: true }}
              className="relative group"
            >
              <div className="bg-pac-dark/40 backdrop-blur-sm p-8 rounded-lg border border-pac-purple-lighter/20 hover:border-pac-gold/50 transition-all duration-300 h-full">
                <motion.span
                  className="font-playfair text-6xl lg:text-7xl font-bold text-pac-purple-lighter/30 absolute top-4 left-4"
                  initial={{ opacity: 0.5 }}
                  whileHover={{ opacity: 1, scale: 1.1 }}
                >
                  {step.number}
                </motion.span>
                <div className="relative z-10 pt-16">
                  <h3 className="font-playfair text-2xl lg:text-3xl font-bold mb-4 group-hover:text-pac-gold transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-pac-gray leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
              
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" className="text-pac-gold/50">
                    <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
