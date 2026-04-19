"use client";

import { motion } from 'framer-motion';
import React from "react";

export default function Hero() {
    
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <section id="hero" className="min-h-screen bg-[#FFFFFF] flex items-center relative overflow-hidden">
      
      {/* ✅ UPDATED: mobile alignment + padding */}
      <div className="container mx-auto px-6 relative z-10 min-h-[calc(100vh-100px)] flex flex-col justify-start md:justify-center pt-16 md:pt-24 pb-10">

        {/* TEXT */}
        <div className="w-full md:w-[55%] lg:w-[50%] xl:w-[50%] flex flex-col items-center md:items-start text-center md:text-left relative z-20 mt-4 md:mt-0">

          <motion.h1 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-[clamp(30px,5vw,64px)] lg:text-[clamp(64px,5vw,81px)] text-[#0A2373] leading-[1.1] font-avant"
          >
            Hi! I’m Cris Sauquillo,<br />
            <span className="italic font-libre-bodoni text-[clamp(38px,6vw,100px)] leading-[1.1]">
              UI/UX Designer!
            </span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mt-6 text-[clamp(11px,2vw,18px)] text-[#0A2373]/80 leading-relaxed font-avant max-w-[750px]"
          >
            My aim is to create a favorable impression on clients, colleagues, and online audiences by leveraging my expertise and experience to craft engaging and visually appealing websites.
          </motion.p>
          
          {/* ✅ tighter spacing on mobile */}
          <div className="mt-6 md:mt-8">
            <button 
              onClick={() => scrollToSection("portfolio")}
              className="bg-brand-blue text-white px-8 py-3 md:px-10 md:py-4 rounded-full font-bold shadow-xl hover:bg-[#204CCD] cursor-pointer"
            >
              See Portfolio
            </button>
          </div>
        </div>

        {/* IMAGE */}
        <div 
          className="absolute z-30 
          bottom-[-37%] left-1/2 -translate-x-[54%] translate-y-[10%] 
          md:bottom-1/2 md:translate-y-[75%] md:left-auto md:right-0 md:translate-x-[15%] 
          w-[200vw] h-[200vw] 
          md:w-[90vh] md:h-[90vh] 
          lg:w-[110vh] lg:h-[110vh] 
          pointer-events-none"
        >
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="w-full h-full relative"
          >
            
            
            {/* bigger scale on mobile */}
            <img 
              src="/images/pic.png" 
              alt="Cris Sauquillo" 
              className="w-full h-full object-contain md:object-cover scale-150 md:scale-165 opacity-100 relative z-30 " 
            />

            {/* GRADIENT */}
            <div className="absolute inset-0 z-0 flex items-center justify-center md:items-start md:justify-end md:pr-[10%]">
              <div
                className="
                  /* Mobile: */
                  w-[50%] h-[50%] blur-[60px] translate-y-[-20%] translate-x-[10%]
                  /* Desktop: */
                  md:w-[75%] md:h-[75%] md:blur-[100px] md:translate-y-[-10%] md:translate-x-[2%] 
                  rounded-full"
                style={{
                  background:
                    "radial-gradient(circle, rgba(0,80,253,0.55) 0%, rgba(0,80,253,0.35) 75%, rgba(0,80,253,0.55) 200%, transparent 100%)",
                }}
              ></div>
            </div>

          </motion.div>
        </div>

        {/* FLOATING ELEMENTS */}
        <div className="absolute inset-0 z-20 pointer-events-none">
          
          {/* Mobile: w-24, top-0, left-0 | Desktop md:10 */}

          <motion.img
            src="/images/element1.png"
            className="absolute w-34 top-[1%] left-[-17%] md:w-70 md:-top-[10%] md:-left-[17%] drop-shadow-xl pointer-events-auto"
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            whileHover={{ rotate: 25, scale: 1.1 }}
          />

          <motion.img
            src="/images/element2.png"
            className="absolute w-24 top-[45%] left-[5%] md:w-60 md:top-[-5%] md:left-[31%] drop-shadow-xl pointer-events-auto"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            whileHover={{ rotate: -25, scale: 1.1 }}
          />

          <motion.img
            src="/images/element3.png"
            className="absolute w-28 top-[32%] right-[-13%] md:w-70 md:top-[-14%] md:right-[-16%] drop-shadow-2xl pointer-events-auto"
            animate={{ y: [0, 15, 0] }}
            transition={{ duration: 6, repeat: Infinity }}
            whileHover={{ rotate: -15, scale: 1.05 }}
          />

          <motion.img
            src="/images/element4.png"
            className="absolute w-28 bottom-[-24%] left-[-10%] md:w-70 md:bottom-[-17%] md:left-[15%] drop-shadow-xl pointer-events-auto"
            animate={{ x: [0, 10, 0], y: [0, -10, 0] }}
            transition={{ duration: 7, repeat: Infinity }}
            whileHover={{ rotate: -15, scale: 1.05 }}
          />

          <motion.img
            src="/images/element5.png"
            className="absolute w-20 bottom-[10%] left-[3%] md:w-50 md:bottom-[15%] md:left-[50%] drop-shadow-lg pointer-events-auto"
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 4.5, repeat: Infinity }}
            whileHover={{ scale: 1.2 }}
          />

          <motion.img
            src="/images/element6.png"
            className="absolute w-24 bottom-[2%] right-[-10%] md:w-55 md:bottom-[4%] md:right-[-15%] drop-shadow-2xl pointer-events-auto"
            animate={{ rotate: [0, 8, 0] }}
            transition={{ duration: 5, repeat: Infinity }}
            whileHover={{ scale: 1.1 }}
          />
        </div>
      </div>

      {/* BACKGROUND BLUR */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-blue-100 rounded-full blur-[150px] opacity-20 -z-10"></div>
    </section>
  );
}