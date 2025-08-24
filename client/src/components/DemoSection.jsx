import React from 'react';
import { motion } from 'framer-motion';

export default function DemoSection() {
  return (
    <section id="demo" className="py-24 px-4 max-w-4xl mx-auto">
      <motion.h2
        className="text-3xl font-bold mb-10 text-indigo-300 text-center"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
      >
        Demo
      </motion.h2>
      <div className="flex flex-col items-center justify-center">
  <div className="w-full max-w-3xl h-64 bg-gray-800 rounded-xl mb-6 shadow-lg overflow-hidden flex items-center justify-center border-4 border-white">
          <video
            className="w-full h-full object-cover"
            src="/demo.mp4"
            autoPlay
            loop
            muted
            playsInline
            controls={false}
            style={{ pointerEvents: 'none' }}
          />
        </div>
      </div>
    </section>
  );
}
