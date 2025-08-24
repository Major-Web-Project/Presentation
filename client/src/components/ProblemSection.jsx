import React from 'react';
import { motion } from 'framer-motion';

const problem = `
Many learners struggle to stay on track with their goals due to lack of structure, feedback, and motivation. Infinite Learning aims to solve this by providing a platform where users can set, track, and achieve their learning goals with personalized tasks, progress analytics, and community support.`;

const goals = [
  'Help users set clear, actionable learning goals',
  'Provide daily/weekly tasks and progress tracking',
  'Enable feedback and motivation through analytics',
  'Support a wide range of learning topics and styles',
];

export default function ProblemSection() {
  return (
    <section id="problem" className="py-24 px-4 max-w-4xl mx-auto">
      <motion.h2
        className="text-3xl font-bold mb-6 text-indigo-300"
        initial={{ opacity: 0, x: -40 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
      >
        Problem Statement & Introduction
      </motion.h2>
      <motion.p
        className="text-lg text-gray-200 mb-8"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.7 }}
        viewport={{ once: true }}
      >
        {problem}
      </motion.p>
      <motion.ul
        className="space-y-3"
        initial="hidden"
        whileInView="visible"
        variants={{
          visible: { transition: { staggerChildren: 0.2 } },
        }}
        viewport={{ once: true }}
      >
        {goals.map((goal, i) => (
          <motion.li
            key={i}
            className="flex items-center gap-3 text-gray-100"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.3 + i * 0.2 }}
          >
            <span className="inline-block w-3 h-3 bg-indigo-400 rounded-full"></span>
            {goal}
          </motion.li>
        ))}
      </motion.ul>
    </section>
  );
}
