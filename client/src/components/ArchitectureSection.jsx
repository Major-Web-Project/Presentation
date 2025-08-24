import React from 'react';
import { motion } from 'framer-motion';
import FlowChart from './FlowChart';

export default function ArchitectureSection() {
  return (
    <section id="architecture" className="py-24 px-4 max-w-6xl mx-auto">
      <motion.h2
        className="text-3xl font-bold mb-10 text-indigo-300 text-center"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
      >
        System Architecture
      </motion.h2>
      <div className="flex flex-col md:flex-row gap-8 items-center justify-center">
        <FlowChart />
        <motion.div
          className="max-w-md text-gray-300"
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3, duration: 0.7 }}
          viewport={{ once: true }}
        >
          <p>
            The Infinite Learning platform uses a modern architecture:
          </p>
          <ul className="list-disc ml-6 mt-2 space-y-1">
            <li>React frontend for interactive UI</li>
            <li>Node.js/Express and Django REST API backend</li>
            <li>MongoDB/SQLite for data storage</li>
            <li>File storage for user uploads</li>
            <li>Secure API communication</li>
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
