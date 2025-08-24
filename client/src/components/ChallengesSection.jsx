import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const challenges = [
  {
    title: 'Integrating Multiple Backends',
    desc: 'Coordinating between Node.js and Django APIs required careful API design and CORS management.',
  },
  {
    title: 'Real-time Progress Updates',
    desc: 'Implementing live updates for user progress and analytics involved using websockets and efficient state management.',
  },
  {
    title: 'Secure File Handling',
    desc: 'Ensuring safe file uploads and downloads with validation and storage abstraction.',
  },
  {
    title: 'Responsive & Animated UI',
    desc: 'Balancing rich animations with performance and accessibility for all users.',
  },
];

export default function ChallengesSection() {
  const [open, setOpen] = useState(null);
  return (
    <section id="challenges" className="py-24 px-4 max-w-4xl mx-auto">
      <motion.h2
        className="text-3xl font-bold mb-10 text-indigo-300 text-center"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
      >
        Challenges & Solutions
      </motion.h2>
      <div className="space-y-4">
        {challenges.map((ch, i) => (
          <motion.div
            key={ch.title}
            className="bg-gray-800 rounded-xl p-5 shadow-lg cursor-pointer"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1, duration: 0.6 }}
            viewport={{ once: true }}
            onClick={() => setOpen(open === i ? null : i)}
          >
            <div className="flex items-center gap-3">
              <span className="text-2xl">💡</span>
              <span className="font-semibold text-indigo-200">{ch.title}</span>
            </div>
            <AnimatePresence>
              {open === i && (
                <motion.div
                  className="text-gray-300 text-sm mt-2"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.4 }}
                  style={{ overflow: 'hidden' }}
                >
                  {ch.desc}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
