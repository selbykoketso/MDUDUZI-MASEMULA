"use client";

import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <section className="relative flex flex-col lg:flex-row items-center justify-center text-center min-h-screen px-6 overflow-hidden">
      {/* 🟣 Left Pentagon Profile Photo */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2 }}
        className="absolute left-6 lg:left-1/4 top-1/2 w-72 h-72 lg:w-72 lg:h-72 z-20"
      >
        <svg
          width="100%"
          height="100%"
          viewBox="0 0 200 200"
          xmlns="http://www.w3.org/2000/svg"
          className="duration-700 scale-200"
        >
          <defs>
            {/* ⬡ House-style pentagon mask - pointing RIGHT */}
            <mask id="maskPentagon" maskUnits="userSpaceOnUse">
              <g transform="rotate(90, 100, 100)">
                <polygon points="100,0 200,70 200,200 0,200 0,70" fill="white" />
              </g>
            </mask>
          </defs>

          {/* Profile Image */}
          <image
            href="/images/profile-photo.jpg"
            width="200"
            height="200"
            preserveAspectRatio="xMidYMid slice"
            mask="url(#maskPentagon)"
          />

          {/* ✨ Gradient Overlay */}
          <linearGradient id="grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#A7B5FF" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#F3ACFF" stopOpacity="0.4" />
          </linearGradient>
          <rect
            width="200"
            height="200"
            fill="url(#grad)"
            mask="url(#maskPentagon)"
            className="hover:opacity-20 transition-opacity duration-500"
          />

          {/* 🔲 Subtle border glow */}
          <polygon
            points="100,0 200,70 200,200 0,200 0,70"
            transform="rotate(90, 100, 100)"
            fill="none"
            stroke="url(#grad)"
            strokeWidth="2"
            className="opacity-10 hover:opacity-60 transition-opacity duration-500"
          />
        </svg>
      </motion.div>

      {/* 📝 Text Content */}
      <div className="relative w-full lg:w-1/2 lg:right-0 flex flex-col items-center justify-center z-10 mt-20 lg:mt-0">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent"
        >
          PORTFOLIO
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="flex flex-col text-left space-y-3 max-w-md"
        >
          <p className="text-xl md:text-2xl font-semibold text-white">
            Graphic / Digital Designer
          </p>
          <p className="text-lg text-gray-300 leading-relaxed">
            3D Designer Specialist. Designs In Motion
          </p>
          <p className="text-sm tracking-widest uppercase text-gray-500 border-t border-gray-700 pt-3">
            Present By:{' '}
            <span className="text-white font-semibold">Mduduzi Masemula</span>
          </p>
        </motion.div>

        {/* 🎯 CTA Button */}
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
          className="mt-8 px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 rounded-full font-semibold text-white shadow-lg hover:shadow-purple-500/25 transition-all duration-300 transform hover:scale-105"
        >
          View My Work
        </motion.button>
      </div>
    </section>
  );
}
