import React from 'react';
import { motion } from 'framer-motion';

const roadmap = [
  'Gamification and badges',
  'AI-powered learning recommendations',
  'Integration with more learning platforms',
  'Advanced analytics and reporting',
];

export default function FutureSection() {
  return (
    <section id="future" className="py-24 px-4 max-w-4xl mx-auto">
      <motion.h2
        className="text-3xl font-bold mb-10 text-indigo-300 text-center"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
      >
        Future Enhancements
      </motion.h2>
      <div className="flex flex-col gap-6">
        {roadmap.map((item, i) => (
          <motion.div
            key={item}
            className="flex items-center gap-4 bg-gray-800 rounded-xl p-4 shadow-lg hover:bg-indigo-900 transition-colors duration-300"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.15, duration: 0.5 }}
            viewport={{ once: true }}
          >
            <span className="w-8 h-8 rounded-full bg-indigo-500 flex items-center justify-center text-white font-bold text-lg">
              {i + 1}
            </span>
            <span className="text-gray-100">{item}</span>
          </motion.div>
        ))}
      </div>
      {/* Team Section */}
      <motion.div
        className="mt-16 bg-gray-900 rounded-xl p-8 shadow-lg max-w-2xl mx-auto"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.7 }}
        viewport={{ once: true }}
      >
        <h3 className="text-2xl font-bold text-indigo-200 mb-4 text-center">Team</h3>
        <div className="text-gray-200 text-lg mb-2 text-center">
          <span className="font-semibold">Leader:</span> Vraj Sukhia <span className="text-indigo-400">[2203031241503]</span>
        </div>
        <div className="text-gray-200 text-lg text-center">
          <span className="font-semibold">Members:</span> Meet Maheshwari <span className="text-indigo-400">[2203031240767]</span>,
                                          CHANDAN SWAIN <span className="text-indigo-400">[2203031240245]</span>,
                                          Siddharth bariya <span className="text-indigo-400">[2203031241216]</span>
        </div>
      </motion.div>
    </section>
  );
}
