import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Parallax } from 'react-scroll-parallax';

const keyFeatures = [
  {
    title: 'Goal Tracking',
    desc: 'Users can set, edit, and track their learning goals with visual progress indicators.',
    img: '',
  },
  {
    title: 'Personalized Task Generation',
    desc: 'AI-powered task generation based on user goals and progress.',
    img: '',
  },
  {
    title: 'Progress Analytics',
    desc: 'Charts and reports for weekly, daily, and overall progress.',
    img: '',
  },
  {
    title: 'Secure File Uploads',
    desc: 'Upload assignments and resources securely with validation.',
    img: '',
  },
  {
    title: 'Community & Feedback',
    desc: 'Peer and mentor feedback, testimonials, and leaderboard.',
    img: '',
  },
];

export default function KeyFeaturesSection() {
  const [expanded, setExpanded] = useState(null);
  return (
    <section id="keyfeatures" className="py-24 px-4 max-w-6xl mx-auto">
      <motion.h2
        className="text-3xl font-bold mb-10 text-indigo-300 text-center"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
      >
        Key Features (Deep Dive)
      </motion.h2>
  <div className="flex flex-wrap gap-8 justify-center">
        {keyFeatures.map((feature, i) => (
          <Parallax key={feature.title} speed={-5 + i * 2}>
            <motion.div
              className={`bg-gray-800 rounded-xl p-6 shadow-lg min-w-[260px] max-w-xs cursor-pointer transition-all duration-300 ${expanded === i ? 'scale-105 bg-indigo-900' : ''}`}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              viewport={{ once: true }}
              onClick={() => setExpanded(expanded === i ? null : i)}
            >
              <div className="font-semibold text-lg mb-2 text-indigo-200">{feature.title}</div>
              <motion.div
                className="text-gray-300 text-sm"
                initial={false}
                animate={{ height: expanded === i ? 'auto' : 0, opacity: expanded === i ? 1 : 0.7 }}
                transition={{ duration: 0.4 }}
                style={{ overflow: 'hidden' }}
              >
                {feature.desc}
              </motion.div>
            </motion.div>
          </Parallax>
        ))}
      </div>
    </section>
  );
}
