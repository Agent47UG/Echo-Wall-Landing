import React from 'react';
import { motion } from 'framer-motion';
import { Download, Github, MessageSquare, ShieldCheck, Zap } from 'lucide-react';
import loginLogo from '/assets/login_page_logo.png';

export default function HeroContent() {
  // Fade in animation variants with staggered children
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="flex flex-col justify-center items-center sm:items-start text-center sm:text-left max-w-xl z-10 py-6 md:py-12 mx-auto sm:mx-0"
    >
      {/* Echo Wall Logo (Centered on mobile, left-aligned on sm+) */}
      <motion.div variants={itemVariants} className="mb-6 flex justify-center sm:justify-start w-full">
        <img
          src={loginLogo}
          alt="Echo Wall Logo"
          className="w-[155px] sm:w-[165px] md:w-[190px] h-auto object-contain drop-shadow-[0_0_22px_rgba(45,212,191,0.5)] drop-shadow-[0_0_8px_rgba(58,117,128,0.4)] ml-0 sm:-ml-8"
        />
      </motion.div>

      {/* Description */}
      <motion.p
        variants={itemVariants}
        className="text-lg sm:text-xl text-slate-600 font-normal leading-relaxed mb-8 max-w-lg"
      >
        Express your thoughts freely in a clean, distraction-free text network. Connect with people, join discussions, and share what matters.
      </motion.p>

      {/* Action Buttons (Centered on mobile, left-aligned on sm+) */}
      <motion.div variants={itemVariants} className="flex flex-wrap items-center justify-center sm:justify-start gap-4 mb-10 w-full">
        <a
          href="https://github.com/Agent47UG/Echo_Wall/releases/download/release/echo-wall-v1.0-all.apk"
          target="_blank"
          rel="noopener noreferrer"
          className="group relative inline-flex items-center gap-3 px-7 py-4 rounded-2xl bg-[#1E232A] text-white font-medium text-base shadow-xl hover:shadow-2xl hover:bg-slate-900 transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0"
        >
          <Download className="w-5 h-5 text-[#2DD4BF] group-hover:scale-110 transition-transform duration-300" />
          <span>Download App</span>
          <span className="bg-slate-800 text-xs px-2 py-0.5 rounded-md text-slate-300 font-mono">v1.0</span>
        </a>

        <a
          href="https://github.com/Agent47UG/Echo_Wall"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2.5 px-6 py-4 rounded-2xl bg-white/80 backdrop-blur-md text-slate-800 border border-slate-300/80 font-medium text-base shadow-sm hover:shadow-md hover:bg-white hover:border-slate-400 transition-all duration-300 hover:-translate-y-0.5"
        >
          <Github className="w-5 h-5 text-slate-700" />
          <span>GitHub</span>
        </a>
      </motion.div>

      {/* Quick Feature Pills */}
      <motion.div
        variants={itemVariants}
        className="grid grid-cols-2 sm:grid-cols-3 gap-3 border-t border-slate-300/60 pt-6 w-full justify-items-center sm:justify-items-start"
      >
        <div className="flex items-center gap-2 text-sm font-medium text-slate-700">
          <Zap className="w-4 h-4 text-teal-600" />
          <span>Lightning Fast</span>
        </div>
        <div className="flex items-center gap-2 text-sm font-medium text-slate-700">
          <MessageSquare className="w-4 h-4 text-teal-600" />
          <span>Pure Text Feed</span>
        </div>
        <div className="flex items-center gap-2 text-sm font-medium text-slate-700">
          <ShieldCheck className="w-4 h-4 text-teal-600" />
          <span>Minimal & Clean</span>
        </div>
      </motion.div>
    </motion.div>
  );
}
