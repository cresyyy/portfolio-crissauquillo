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
    <section id="hero" className="h-screen landscape:min-h-[1024px] lg:landscape:!min-h-auto bg-[#FFFFFF] flex relative overflow-hidden">
      
      {/* ✅ UPDATED: mobile alignment + padding */}
      <div className="w-[95vw] max-w-[1488px] grid-rows-[auto_1fr] xl:grid-rows-1 grid-cols-1 grid xl:grid-cols-[1fr_35%] mx-auto relative z-10 min-h-[calc(100vh-100px)] pt-24 md:pt-32 pb-10">

        {/* TEXT */}
        <div className="xl:self-center w-full flex flex-col items-center xl:items-start text-center xl:text-left relative z-20 ">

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
        <div className="relative xl:translate-y-[15%]">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="absolute left-1/2 w-[200%] max-w-[768px] top-[20%] xl:top-1/2 xl:-translate-y-1/2 aspect-square blur-[60px] rounded-full -translate-x-1/2"
            style={{
              background:
                "radial-gradient(circle, rgba(0,80,253,0.55) 0%, rgba(0,80,253,0.35) 75%, rgba(0,80,253,0.55) 200%, transparent 100%)",
            }}
          ></motion.div>

          {/* IMAGE */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className='absolute left-1/2 w-[260vw] sm:w-[220vw] md:min-w-auto md:w-[240vw] md:max-w-[1660px] xl:w-[500%] xl:max-w-[1920px] top-0 translate-y-[-22%] xl:top-1/2 xl:translate-y-[-40%] translate-x-[-53%] aspect-square rounded-full '
          >
            <img 
              src="/images/pic.png" 
              alt="Cris Sauquillo" 
              className="w-full object-cover" 
            />
          </motion.div>
        </div>

        {/* FLOATING ELEMENTS */}
        <div className="absolute inset-0 z-20 pointer-events-none">
          
          {/* Mobile: w-24, top-0, left-0 | Desktop md:10 */}

          <motion.img
            src="/images/element1.png"
            className="absolute w-34 top-[1%] left-[-17%] xl:w-70 xl:-top-[10%] xl:-left-[17%] drop-shadow-xl pointer-events-auto"
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            whileHover={{ rotate: 25, scale: 1.1 }}
          />

          <motion.img
            src="/images/element2.png"
            className="absolute w-24 top-[45%] left-[5%] xl:w-60 xl:top-[-5%] xl:left-[31%] drop-shadow-xl pointer-events-auto"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            whileHover={{ rotate: -25, scale: 1.1 }}
          />

          <motion.img
            src="/images/element3.png"
            className="absolute w-28 top-[32%] right-[-13%] xl:w-70 xl:top-[-14%] xl:right-[-16%] drop-shadow-2xl pointer-events-auto"
            animate={{ y: [0, 15, 0] }}
            transition={{ duration: 6, repeat: Infinity }}
            whileHover={{ rotate: -15, scale: 1.05 }}
          />

          <motion.img
            src="/images/element4.png"
            className="absolute w-28 bottom-[-24%] left-[-10%] xlxl:w-70 xlxl:bottom-[-17%] xlxl:left-[15%] drop-shadow-xl pointer-events-auto"
            animate={{ x: [0, 10, 0], y: [0, -10, 0] }}
            transition={{ duration: 7, repeat: Infinity }}
            whileHover={{ rotate: -15, scale: 1.05 }}
          />

          <motion.img
            src="/images/element5.png"
            className="absolute w-20 bottom-[10%] left-[3%] xlxl:w-50 xlxl:bottom-[15%] xlxl:left-[50%] drop-shadow-lg pointer-events-auto"
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 4.5, repeat: Infinity }}
            whileHover={{ scale: 1.2 }}
          />

          <motion.img
            src="/images/element6.png"
            className="absolute w-24 bottom-[2%] right-[-10%] xlxl:w-55 xlxl:bottom-[4%] xlxl:right-[-15%] drop-shadow-2xl pointer-events-auto"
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