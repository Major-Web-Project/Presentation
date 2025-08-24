import React from 'react';
import { motion } from 'framer-motion';

const aboutText = `Infinite Learning is a next-generation platform designed to make growth limitless. We believe that learning should not be confined by boundaries—it should evolve with your dreams, adapt to your pace, and empower you to achieve more every day. With the blend of AI-powered guidance, personalized roadmaps, curated resources, and progress tracking, Infinite Learning transforms your goals into achievable milestones.`;

const missionText = `At Infinite Learning, our mission is simple yet powerful: To make learning a continuous, personalized, and empowering experience for everyone. We aim to help dreamers become achievers by providing clarity, motivation, and tools that turn aspirations into reality. Our vision is a world where learning never stops, where every individual has the confidence, structure, and resources to keep moving forward—infinitely.`;

const helpList = [
  '🎯 Personalized Roadmaps – AI designs a clear path tailored to your goals and adapts as you grow.',
  '📚 Resource Hub – Get the right articles, videos, and guides for every milestone.',
  '✅ AI Verification – Submit progress and receive instant, reliable feedback.',
  '📊 Performance Dashboard – Track growth with streaks, milestones, and smart insights.',
  '⏳ Productivity Boosters – Stay consistent with reminders, focus tools, and streak tracking.',
];

export default function AboutSection() {
  return (
    <section id="about" className="py-24 px-4 max-w-3xl mx-auto">
      <motion.h2
        className="text-3xl font-bold mb-6 text-indigo-300 text-center"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
      >
        About Infinite Learning
      </motion.h2>
      <motion.p
        className="text-lg text-gray-200 mb-8 text-center"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.7 }}
        viewport={{ once: true }}
      >
        {aboutText}
      </motion.p>
      <motion.h3 className="text-2xl font-bold mb-4 text-indigo-200 text-center"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.7 }}
        viewport={{ once: true }}
      >Our Mission</motion.h3>
      <motion.p className="text-gray-200 mb-8 text-center"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.7 }}
        viewport={{ once: true }}
      >
        {missionText}
      </motion.p>
      <motion.h3 className="text-2xl font-bold mb-4 text-indigo-200 text-center"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.7 }}
        viewport={{ once: true }}
      >How We Help You Succeed</motion.h3>
      <motion.ul className="mb-2 text-lg max-w-xl mx-auto list-none space-y-2"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.7 }}
        viewport={{ once: true }}
      >
        {helpList.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </motion.ul>
    </section>
  );
}
