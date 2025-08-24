import React from 'react';

const navItems = [
  { label: 'Home', to: 'hero' },
  { label: 'Problem', to: 'problem' },
  { label: 'About', to: 'about' },
  { label: 'Features', to: 'features' },
  { label: 'Dev Model', to: 'devmodel' },
  { label: 'Architecture', to: 'architecture' },
  { label: 'Tech Stack', to: 'techstack' },
  { label: 'Key Features', to: 'keyfeatures' },
  { label: 'Database & API', to: 'databaseapi' },
  { label: 'Security', to: 'security' },
  { label: 'Challenges', to: 'challenges' },
  { label: 'Demo', to: 'demo' },
  { label: 'Future', to: 'future' },
  { label: 'Contact', to: 'conclusion' },
];

export default function Navbar({ currentIndex = 0, setIndex }) {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-gray-950 bg-opacity-80 backdrop-blur border-b border-gray-800">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-3">
        <span className="font-bold text-xl tracking-tight text-indigo-400">Infinite Learning</span>
        <div className="hidden md:flex gap-6">
          {navItems.map((item, i) => (
            <button
              key={item.to}
              onClick={() => setIndex && setIndex(i)}
              className={`cursor-pointer bg-transparent border-none outline-none text-gray-200 hover:text-indigo-400 transition-colors font-medium ${currentIndex === i ? 'text-indigo-400 underline' : ''}`}
              style={{ background: 'none' }}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}
