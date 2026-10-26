import React from 'react';
import { motion } from 'framer-motion';

// Assets
import mainPage from '/assets/main_page.webp';
import postPage from '/assets/post_page.webp';
import profilePage from '/assets/profile_page.webp';
import searchPage from '/assets/search_page.webp';
import settingsPage from '/assets/settings_page.webp';

export default function PhoneDeck({ showGlow = true }) {
  /*
    Desktop & Tablet Deck Data (Preserved 100% unchanged for sm+ screens):
  */
  const desktopPhones = [
    // --- RIGHT COLUMN (Column 2) ---
    {
      id: 'settings',
      src: settingsPage,
      alt: 'Echo Wall Settings Page',
      target: { x: 335, y: -180 },
      initial: { x: 335, y: 500, opacity: 0 },
      delay: 0.22,
      width: 'sm:w-[215px] md:w-[250px] lg:w-[280px]',
    },
    {
      id: 'search',
      src: searchPage,
      alt: 'Echo Wall Search Page',
      target: { x: 78, y: 130 },
      initial: { x: 78, y: 500, opacity: 0 },
      delay: 0.40,
      width: 'sm:w-[215px] md:w-[250px] lg:w-[280px]',
    },
    {
      id: 'profile',
      src: profilePage,
      alt: 'Echo Wall Profile Page',
      target: { x: -180, y: -180 },
      initial: { x: -180, y: 500, opacity: 0 },
      delay: 0.22,
      width: 'sm:w-[215px] md:w-[250px] lg:w-[280px]',
    },

    // --- LEFT COLUMN (Column 1) ---
    {
      id: 'main',
      src: mainPage,
      alt: 'Echo Wall Main Feed',
      target: { x: 70, y: -420 },
      initial: { x: 70, y: 500, opacity: 0 },
      delay: 0.1,
      width: 'sm:w-[230px] md:w-[265px] lg:w-[295px]',
    },
    {
      id: 'post',
      src: postPage,
      alt: 'Echo Wall Post Page',
      target: { x: -435, y: 50 },
      initial: { x: -435, y: 500, opacity: 0 },
      delay: 0.40,
      width: 'sm:w-[215px] md:w-[250px] lg:w-[280px]',
    },
    {
      id: 'post2',
      src: postPage,
      alt: 'Echo Wall Post Page',
      target: { x: -175, y: 340 },
      initial: { x: -175, y: 650, opacity: 0 },
      delay: 0.50,
      width: 'sm:w-[215px] md:w-[250px] lg:w-[280px]',
    },
    {
      id: 'post3',
      src: postPage,
      alt: 'Echo Wall Post Page',
      target: { x: 340, y: 340 },
      initial: { x: 340, y: 650, opacity: 0 },
      delay: 0.50,
      width: 'sm:w-[215px] md:w-[250px] lg:w-[280px]',
    },
  ];

  return (
    <div className="relative w-full h-full flex items-center justify-center overflow-hidden select-none">
      {/* Background Soft Glow (Desktop only) */}
      {showGlow && (
        <div className="hidden lg:block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[580px] h-[580px] bg-gradient-to-tr from-teal-200/30 via-slate-300/20 to-indigo-200/20 rounded-full blur-3xl pointer-events-none" />
      )}

      {/* ========================================================= */}
      {/* 📱 MOBILE VIEW (< sm): Clean 2-Phone Hero Focus Showcase  */}
      {/* ========================================================= */}
      <div className="flex sm:hidden items-center justify-center relative w-full h-full py-4 translate-x-4 sm:translate-x-0">
        {/* Main Feed Phone (Front & Center) */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-20 w-[210px] filter drop-shadow-[0_20px_35px_rgba(0,0,0,0.25)]"
        >
          <img
            src={mainPage}
            alt="Echo Wall Main Feed"
            className="w-full h-auto object-contain"
          />
        </motion.div>

        {/* Post Page Phone (Peeking Behind to the Right) */}
        <motion.div
          initial={{ opacity: 0, y: 60, x: 20 }}
          animate={{ opacity: 1, y: 15, x: -20 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 w-[185px] filter drop-shadow-[0_15px_25px_rgba(0,0,0,0.18)] rotate-6 -ml-10 opacity-95"
        >
          <img
            src={postPage}
            alt="Echo Wall Post Page"
            className="w-full h-auto object-contain"
          />
        </motion.div>
      </div>

      {/* ========================================================= */}
      {/* 💻 DESKTOP & TABLET VIEW (sm+): 3D Tilted Rotated Deck    */}
      {/* ========================================================= */}
      <div className="hidden sm:block relative w-0 h-0 transform -rotate-[32deg] sm:scale-[0.85] md:scale-[0.9] lg:scale-[1.0] xl:scale-[1.08] transition-transform duration-500">
        {desktopPhones.map((phone) => (
          <motion.div
            key={phone.id}
            initial={phone.initial}
            animate={{
              x: phone.target.x,
              y: phone.target.y,
              opacity: 1,
            }}
            transition={{
              type: 'spring',
              stiffness: 60,
              damping: 14,
              mass: 0.8,
              delay: phone.delay,
            }}
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              transform: 'translate(-50%, -50%)',
              willChange: 'transform, opacity',
              backfaceVisibility: 'hidden',
            }}
            className={`${phone.width} filter drop-shadow-[0_22px_32px_rgba(0,0,0,0.26)]`}
          >
            <img
              src={phone.src}
              alt={phone.alt}
              className="w-full h-auto object-contain"
              loading="eager"
            />
          </motion.div>
        ))}
      </div>
    </div>
  );
}
