import React from 'react';
import { motion } from 'framer-motion';

const securityMeasures = [
  'JWT-based authentication and authorization',
  'Input validation and sanitization',
  'Role-based access control',
  'Secure file uploads with type/size checks',
  'Error boundaries and global error handling',
  'HTTPS and secure API communication',
];

export default function SecuritySection() {
  return (
    <section id="security" className="py-24 px-4 max-w-4xl mx-auto">
      <motion.h2
        className="text-3xl font-bold mb-10 text-indigo-300 text-center"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
      >
        Security & Best Practices
      </motion.h2>
      <ul className="space-y-4">
        {securityMeasures.map((item, i) => (
          <motion.li
            key={item}
            className="flex items-center gap-3 text-gray-100"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.15, duration: 0.5 }}
            viewport={{ once: true }}
          >
            <motion.span
              className="inline-block w-6 h-6 rounded-full bg-green-500 flex items-center justify-center text-white mr-2"
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              transition={{ delay: 0.2 + i * 0.15, type: 'spring', stiffness: 300 }}
              viewport={{ once: true }}
            >
              ✓
            </motion.span>
            {item}
          </motion.li>
        ))}
      </ul>
    </section>
  );
}
