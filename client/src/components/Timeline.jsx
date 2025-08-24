import React from 'react';
import { motion } from 'framer-motion';

export default function Timeline({ steps }) {
  return (
    <div className="flex flex-col md:flex-row items-center justify-center gap-8">
      {steps.map((step, i) => (
        <motion.div
          key={step.title}
          className="flex flex-col items-center"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.2, duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="w-10 h-10 rounded-full bg-indigo-500 flex items-center justify-center text-white font-bold text-lg mb-2 border-4 border-indigo-300 shadow-lg">
            {i + 1}
          </div>
          <div className="text-indigo-200 font-semibold text-center">{step.title}</div>
          <div className="text-gray-300 text-xs text-center max-w-[120px]">{step.desc}</div>
          {i < steps.length - 1 && (
            <motion.div
              className="h-12 w-1 bg-indigo-400 my-2"
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              transition={{ delay: i * 0.2 + 0.1, duration: 0.5 }}
              viewport={{ once: true }}
            />
          )}
        </motion.div>
      ))}
    </div>
  );
}
