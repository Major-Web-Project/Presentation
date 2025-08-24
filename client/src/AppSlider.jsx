import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import ProblemSection from './components/ProblemSection';
import FeaturesSection from './components/FeaturesSection';
import DevModelSection from './components/DevModelSection';
import ArchitectureSection from './components/ArchitectureSection';
import TechStackSection from './components/TechStackSection';
import KeyFeaturesSection from './components/KeyFeaturesSection';
import DatabaseApiSection from './components/DatabaseApiSection';
import SecuritySection from './components/SecuritySection';
import ChallengesSection from './components/ChallengesSection';
import DemoSection from './components/DemoSection';
import FutureSection from './components/FutureSection';
import ConclusionSection from './components/ConclusionSection';

const sections = [
  { id: 'hero', Component: HeroSection },
  { id: 'problem', Component: ProblemSection },
  { id: 'about', Component: AboutSection },
  { id: 'features', Component: FeaturesSection },
  { id: 'devmodel', Component: DevModelSection },
  { id: 'architecture', Component: ArchitectureSection },
  { id: 'techstack', Component: TechStackSection },
  { id: 'keyfeatures', Component: KeyFeaturesSection },
  { id: 'databaseapi', Component: DatabaseApiSection },
  { id: 'security', Component: SecuritySection },
  { id: 'challenges', Component: ChallengesSection },
  { id: 'demo', Component: DemoSection },
  { id: 'future', Component: FutureSection },
  { id: 'conclusion', Component: ConclusionSection },
];

export default function AppSlider() {
  const [index, setIndex] = useState(0);

  const goNext = () => setIndex((i) => (i < sections.length - 1 ? i + 1 : i));
  const goPrev = () => setIndex((i) => (i > 0 ? i - 1 : i));

  // Keyboard navigation
  React.useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'ArrowRight') goNext();
      if (e.key === 'ArrowLeft') goPrev();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  // Mouse navigation
  const handleClick = (e) => {
    if (e.clientX > window.innerWidth / 2) {
      goNext();
    } else {
      goPrev();
    }
  };

  const { Component } = sections[index];

  return (
  <div className="bg-gray-950 text-white min-h-screen overflow-hidden scrollbar-hide">
      <Navbar currentIndex={index} setIndex={setIndex} />
      <div className="relative min-h-screen flex flex-col justify-center items-center" onClick={handleClick} style={{ cursor: 'pointer' }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ x: 200, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -200, opacity: 0 }}
            transition={{ duration: 0.6, ease: 'easeInOut' }}
            className="w-full"
          >
            <Component />
          </motion.div>
        </AnimatePresence>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
          {sections.map((s, i) => (
            <button
              key={s.id}
              className={`w-3 h-3 rounded-full ${i === index ? 'bg-indigo-400' : 'bg-gray-700'} transition-colors`}
              onClick={(e) => { e.stopPropagation(); setIndex(i); }}
              aria-label={`Go to section ${s.id}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
