import React from 'react';
import { motion } from 'framer-motion';

const endpoints = [
  { method: 'GET', path: '/api/goals', desc: 'List all user goals' },
  { method: 'POST', path: '/api/tasks', desc: 'Create a new task' },
  { method: 'GET', path: '/api/progress', desc: 'Get user progress analytics' },
  { method: 'POST', path: '/api/upload', desc: 'Upload a file' },
];

export default function DatabaseApiSection() {
  return (
    <section id="databaseapi" className="py-24 px-4 max-w-5xl mx-auto">
      <motion.h2
        className="text-3xl font-bold mb-10 text-indigo-300 text-center"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
      >
        Database & API Design
      </motion.h2>
      <div className="flex flex-col md:flex-row gap-8 items-center justify-center">
        <motion.div
          className="bg-gray-800 rounded-xl p-6 shadow-lg flex-1"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 0.7 }}
          viewport={{ once: true }}
        >
          <h3 className="text-lg font-semibold text-indigo-200 mb-4">Sample API Endpoints</h3>
          <ul className="space-y-3">
            {endpoints.map((ep, i) => (
              <motion.li
                key={ep.path}
                className="flex items-center gap-3 bg-gray-900 rounded p-2"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + i * 0.1, duration: 0.5 }}
                viewport={{ once: true }}
              >
                <span className="font-mono text-xs px-2 py-1 rounded bg-indigo-700 text-white">{ep.method}</span>
                <span className="font-mono text-xs text-indigo-200">{ep.path}</span>
                <span className="text-gray-300 text-xs">{ep.desc}</span>
              </motion.li>
            ))}
          </ul>
        </motion.div>
        <motion.div
          className="flex-1"
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4, duration: 0.7 }}
          viewport={{ once: true }}
        >
          <svg width="260" height="180" viewBox="0 0 260 180" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* ER Diagram Example */}
            <rect x="20" y="20" width="80" height="40" rx="8" fill="#6366f1" />
            <text x="60" y="45" textAnchor="middle" fill="#fff" fontSize="14">User</text>
            <rect x="160" y="20" width="80" height="40" rx="8" fill="#10b981" />
            <text x="200" y="45" textAnchor="middle" fill="#fff" fontSize="14">Goal</text>
            <rect x="20" y="120" width="80" height="40" rx="8" fill="#f59e42" />
            <text x="60" y="145" textAnchor="middle" fill="#fff" fontSize="14">Task</text>
            <rect x="160" y="120" width="80" height="40" rx="8" fill="#818cf8" />
            <text x="200" y="145" textAnchor="middle" fill="#fff" fontSize="14">File</text>
            {/* Relations */}
            <line x1="100" y1="40" x2="160" y2="40" stroke="#fff" strokeWidth="2" />
            <line x1="60" y1="60" x2="60" y2="120" stroke="#fff" strokeWidth="2" />
            <line x1="200" y1="60" x2="200" y2="120" stroke="#fff" strokeWidth="2" />
          </svg>
        </motion.div>
      </div>
    </section>
  );
}
