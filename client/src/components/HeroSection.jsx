import React from 'react';
import { motion } from 'framer-motion';
import { Parallax } from 'react-scroll-parallax';

export default function HeroSection() {
  return (
  <section id="hero" className="relative min-h-screen flex flex-col justify-center items-center overflow-hidden pb-12">
      {/* Animated background video from online source */}
      <video autoPlay loop muted playsInline className="absolute w-full h-full object-cover opacity-30 z-0 pointer-events-none">
        <source src="https://videos.pexels.com/video-files/6961824/6961824-uhd_2560_1440_30fps.mp4" type="video/mp4" />
      </video>
      <motion.h1
        className="text-5xl font-bold text-white z-10 text-center mt-16"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 1 }}
      >
        Infinite Learning
      </motion.h1>
      <motion.p
        className="text-xl text-white mt-4 z-10 text-center"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 1 }}
      >
        Track and crack your goal
      </motion.p>
  {/* Removed team and date info as requested */}
    </section>
  );
}
