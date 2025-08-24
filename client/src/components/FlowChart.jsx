
import React from 'react';
import { motion } from 'framer-motion';

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.18,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const lineVariants = {
  hidden: { pathLength: 0 },
  visible: { pathLength: 1 },
};

export default function FlowChart() {
  return (
    <motion.svg
      width="420"
      height="350"
      viewBox="0 0 420 350"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="drop-shadow-2xl"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={containerVariants}
    >
      {/* User */}
      <motion.rect
        x="160" y="20" width="100" height="44" rx="16"
        fill="url(#userGradient)" filter="url(#shadow)"
        variants={itemVariants}
      />
      <motion.text
        x="210" y="48" textAnchor="middle" fill="#fff" fontSize="18" fontWeight="bold"
        variants={itemVariants}
      >
        👤 User
      </motion.text>
      {/* Arrow to Frontend */}
      <motion.line
        x1="210" y1="64" x2="210" y2="104" stroke="#fff" strokeWidth="4" strokeDasharray="8 6"
        variants={lineVariants}
        transition={{ duration: 0.7 }}
      />
      {/* Frontend */}
      <motion.rect
        x="90" y="104" width="240" height="56" rx="18"
        fill="url(#frontendGradient)" filter="url(#shadow)"
        variants={itemVariants}
      />
      <motion.text
        x="210" y="138" textAnchor="middle" fill="#fff" fontSize="18" fontWeight="bold"
        variants={itemVariants}
      >
        ⚛️ React Frontend
      </motion.text>
      {/* Arrow to Backend */}
      <motion.line
        x1="210" y1="160" x2="210" y2="200" stroke="#fff" strokeWidth="4" strokeDasharray="8 6"
        variants={lineVariants}
        transition={{ duration: 0.7 }}
      />
      {/* Backend + File Storage (combined shape) */}
      <g>
        <motion.rect
          x="90" y="200" width="180" height="56" rx="18"
          fill="url(#backendGradient)" filter="url(#shadow)"
          variants={itemVariants}
        />
        <motion.rect
          x="270" y="200" width="130" height="56" rx="18"
          fill="url(#fileGradient)" filter="url(#shadow)"
          variants={itemVariants}
        />
        <motion.text
          x="180" y="234" textAnchor="middle" fill="#fff" fontSize="17" fontWeight="bold"
          variants={itemVariants}
        >
          🔗 Node/Django API
        </motion.text>
        <motion.text
          x="335" y="234" textAnchor="middle" fill="#fff" fontSize="15" fontWeight="bold"
          variants={itemVariants}
        >
          🗄️ File Storage
        </motion.text>
      </g>
      {/* Arrow to DB */}
      <motion.line
        x1="210" y1="256" x2="210" y2="296" stroke="#fff" strokeWidth="4" strokeDasharray="8 6"
        variants={lineVariants}
        transition={{ duration: 0.7 }}
      />
      {/* Database */}
      <motion.rect
        x="140" y="296" width="140" height="44" rx="16"
        fill="url(#userGradient)" filter="url(#shadow)"
        variants={itemVariants}
      />
      <motion.text
        x="210" y="324" textAnchor="middle" fill="#fff" fontSize="18" fontWeight="bold"
        variants={itemVariants}
      >
        🗃️ Database
      </motion.text>
      {/* SVG Gradients */}
      <defs>
        <linearGradient id="userGradient" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#6366f1" />
          <stop offset="100%" stopColor="#818cf8" />
        </linearGradient>
        <linearGradient id="frontendGradient" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#10b981" />
          <stop offset="100%" stopColor="#34d399" />
        </linearGradient>
        <linearGradient id="backendGradient" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f59e42" />
          <stop offset="100%" stopColor="#fbbf24" />
        </linearGradient>
        <linearGradient id="fileGradient" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#6366f1" />
          <stop offset="100%" stopColor="#818cf8" />
        </linearGradient>
        <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor="#000" floodOpacity="0.25" />
        </filter>
      </defs>
    </motion.svg>
  );
}
