import React from 'react';
import { motion } from 'framer-motion';

export default function ConclusionSection() {
  return (
    <section id="conclusion" className="py-24 px-4 max-w-3xl mx-auto text-center">
      <motion.h2
        className="text-3xl font-bold mb-6 text-indigo-300"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
      >
        Conclusion
      </motion.h2>
      <motion.p
        className="text-lg text-gray-200 mb-8"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.7 }}
        viewport={{ once: true }}
      >
        Infinite Learning empowers users to take control of their learning journey, track progress, and achieve their goals.
      </motion.p>
    </section>
  );
}
