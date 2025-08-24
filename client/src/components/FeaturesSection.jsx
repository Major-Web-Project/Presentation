import React from 'react';
import { motion } from 'framer-motion';

const features = [
  { title: 'Goal Tracking', icon: '🎯', desc: 'Set and monitor your learning goals with ease.' },
  { title: 'Personalized Tasks', icon: '📝', desc: 'Receive daily/weekly tasks tailored to your goals.' },
  { title: 'Progress Analytics', icon: '📊', desc: 'Visualize your progress with charts and stats.' },
  { title: 'Community Support', icon: '🤝', desc: 'Engage with peers for motivation and help.' },
  { title: 'Resource Library', icon: '📚', desc: 'Access curated resources for every topic.' },
  { title: 'Secure File Uploads', icon: '🔒', desc: 'Upload and manage your learning files safely.' },
];

export default function FeaturesSection() {
  return (
    <section id="features" className="py-24 px-4 max-w-6xl mx-auto">
      <motion.h2
        className="text-3xl font-bold mb-10 text-indigo-300 text-center"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
      >
        Project Overview & Features
      </motion.h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {features.map((feature, i) => (
          <motion.div
            key={feature.title}
            className="bg-gray-800 rounded-xl p-6 shadow-lg hover:scale-105 hover:shadow-indigo-400/30 transition-transform duration-300 cursor-pointer group"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1, duration: 0.6 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.07, boxShadow: '0 8px 32px 0 rgba(99,102,241,0.2)' }}
          >
            <div className="text-4xl mb-3 group-hover:animate-bounce">{feature.icon}</div>
            <div className="font-semibold text-lg mb-1 text-indigo-200">{feature.title}</div>
            <div className="text-gray-300 text-sm">{feature.desc}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
