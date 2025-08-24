import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const techs = [
  { name: 'React', logo: '⚛️', desc: 'Frontend UI library' },
  { name: 'Tailwind CSS', logo: '🌬️', desc: 'Utility-first CSS framework' },
  { name: 'Node.js', logo: '🟢', desc: 'Backend JavaScript runtime' },
  { name: 'Express', logo: '🚂', desc: 'Node.js web framework' },
  { name: 'Django', logo: '🐍', desc: 'Python backend framework' },
  { name: 'MongoDB', logo: '🍃', desc: 'NoSQL database' },
  { name: 'SQLite', logo: '🗄️', desc: 'Lightweight SQL database' },
  { name: 'Framer Motion', logo: '🎞️', desc: 'React animation library' },
  { name: 'react-scroll-parallax', logo: '🌀', desc: 'Parallax scroll effects' },
];

export default function TechStackSection() {
  return (
    <section id="techstack" className="py-24 px-4 max-w-6xl mx-auto">
      <motion.h2
        className="text-3xl font-bold mb-10 text-indigo-300 text-center"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
      >
        Technology Stack
      </motion.h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8 justify-items-center">
        <AnimatePresence>
          {techs.map((tech, i) => (
            <motion.div
              key={tech.name}
              className="flex flex-col items-center bg-gray-800 rounded-xl p-5 shadow-lg hover:scale-110 hover:bg-indigo-800 transition-transform duration-300 cursor-pointer group relative"
              initial={{ opacity: 0, y: 40, rotate: -10 }}
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.13, rotate: 5 }}
            >
              <span className="text-4xl mb-2">{tech.logo}</span>
              <span className="font-semibold text-indigo-200">{tech.name}</span>
              <span className="absolute bottom-2 left-1/2 -translate-x-1/2 text-xs bg-indigo-700 text-white px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-20">
                {tech.desc}
              </span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </section>
  );
}
