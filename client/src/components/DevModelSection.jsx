import React from 'react';
import { motion } from 'framer-motion';
import Timeline from './Timeline';

const steps = [
  { title: 'Requirement Gathering', desc: 'Collect user needs and define project scope.' },
  { title: 'Planning', desc: 'Break down features into sprints and tasks.' },
  { title: 'Design', desc: 'Create wireframes, diagrams, and UI/UX flows.' },
  { title: 'Development', desc: 'Implement features in iterative sprints.' },
  { title: 'Testing', desc: 'Test each module and gather feedback.' },
  { title: 'Deployment', desc: 'Release MVP and iterate based on user input.' },
];

export default function DevModelSection() {
  return (
    <section id="devmodel" className="py-24 px-4 max-w-5xl mx-auto">
      <motion.h2
        className="text-3xl font-bold mb-10 text-indigo-300 text-center"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
      >
        Software Development Model: Agile / Iterative
      </motion.h2>
      <Timeline steps={steps} />
      <motion.p
        className="mt-8 text-gray-300 text-center"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.7 }}
        viewport={{ once: true }}
      >
        We follow an Agile/Iterative approach, allowing for continuous feedback, rapid prototyping, and incremental improvements—ensuring the platform evolves with user needs.
      </motion.p>
    </section>
  );
}
