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
    <section className="h-screen z-50 landscape:min-h-[1024px] lg:landscape:!min-h-auto bg-gradient-to-b from-[#ffffff] to-[#c7d5ff] 
    mt-10 sm:mt-0 md:mt-1 lg:mt-0 xl:mt-0 flex relative overflow-hidden">
      
      {/* CONTAINER */}
      <div className="
        w-[95vw] max-w-[1488px] mx-auto relative z-10 
        min-h-[calc(100vh-100px)] 
        grid grid-cols-1 grid-rows-[auto_1fr]
        xl:grid-cols-[1fr_35%] xl:grid-rows-1

        pt-20 sm:pt-24 md:pt-28 lg:pt-32
        pb-8 sm:pb-10 md:pb-12 lg:pb-10
      ">

        {/* TEXT */}
        <div className="
          xl:self-center w-full flex flex-col 
          items-center xl:items-start 
          text-center xl:text-left 
          relative z-20
          px-2 sm:px-4 md:px-0
        ">

          <motion.h1 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="
              text-[clamp(36px,6vw,40px)]
              sm:text-[clamp(60px,5vw,52px)]
              md:text-[clamp(65px,5vw,64px)]
              lg:text-[clamp(65px,5vw,81px)]
              text-[#0A2373] leading-[1.1] font-avant
            "
          >
            Hi! I’m Cris Sauquillo,<br />
            <span className="
              italic font-libre-bodoni leading-[1.1]
              text-[clamp(48px,7vw,60px)]
              sm:text-[clamp(76px,6vw,75px)]
              md:text-[clamp(80px,6vw,90px)]
              lg:text-[clamp(80px,6vw,100px)]
            ">
            UI/UX Designer!
            </span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="
              mt-4 sm:mt-5 md:mt-6
              text-[12px] sm:text-[14px] md:text-[16px] lg:text-[18px]
              text-[#0A2373]/80 leading-relaxed font-avant
              max-w-[90%] sm:max-w-[600px] md:max-w-[700px] lg:max-w-[750px]
            "
          >
            My aim is to create a favorable impression on clients, colleagues, and online audiences by leveraging my expertise and experience to craft engaging and visually appealing websites.
          </motion.p>
          
          <div className="mt-5 sm:mt-6 md:mt-8">
            <button 
              onClick={() => scrollToSection("portfolio")}
              className="
                bg-brand-blue text-white rounded-full font-bold shadow-xl

                px-6 py-2 text-sm
                sm:px-7 sm:py-3 sm:text-base
                md:px-9 md:py-3 md:text-base
                lg:px-10 lg:py-4 lg:text-lg

                hover:bg-[#204CCD] cursor-pointer
              "
            >
              See Portfolio
            </button>
          </div>
        </div>

        {/* IMAGE */}
        <div className="
          relative 
          mt-16 sm:mt-10 md:mt-4 lg:mt-0
          xl:translate-y-[15%] 
        ">

          {/* GRADIENT */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="
              absolute left-1/2 -translate-x-1/2 aspect-square rounded-full

              w-[180%] sm:w-[160%] md:w-[140%] lg:w-[120%]
              max-w-[600px] sm:max-w-[700px] md:max-w-[768px]

              top-[25%] sm:top-[22%] md:top-[20%]
              xl:top-1/2 xl:-translate-y-1/2

              blur-[50px] sm:blur-[60px] md:blur-[70px]
            "
            style={{
              background:
                "radial-gradient(circle, rgba(0,80,253,0.55) 0%, rgba(0,80,253,0.35) 75%, rgba(0,80,253,0.55) 200%, transparent 100%)",
            }}
          />

          {/* IMAGE */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="
              absolute left-1/2 -translate-x-1/2 aspect-square

              w-[240vw] 
              sm:w-[160vw] 
              md:w-[140vw] 
              lg:w-[120vw] 
              xl:w-[500%]

              max-w-[1400px] md:max-w-[1660px] xl:max-w-[1800px]

              top-0 
              translate-y-[-25%] sm:translate-y-[-24%] md:translate-y-[-22%]
              xl:top-1/2 xl:translate-y-[-43%]

              translate-x-[-54%] sm:translate-x-[-54%] md:translate-x-[-54%]
              xl:translate-x-[-56%]
            "
          >
            <img 
              src="/images/pic.png" 
              alt="Cris Sauquillo" 
              className="w-full object-cover" 
            />
          </motion.div>
        </div>

 {/* FLOATING ELEMENTS */}
        <div className="absolute inset-0 -z-10 pointer-events-none">

          <motion.img
            src="/images/element1.png"
            className="absolute w-24 sm:w-28 md:w-32 lg:w-40 xl:w-70 top-[2%] left-[-6%] xl:-top-[4%] xl:-left-[17%] -z-10"
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
          />

          <motion.img
            src="/images/element2.png"
            className="absolute w-20 sm:w-28 md:w-34 lg:w-40 xl:w-60 top-[35%] left-[4%] xl:top-[5%] xl:left-[31%]"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
          />

          <motion.img
            src="/images/element3.png"
            className="absolute w-24 sm:w-28 md:w-32 lg:w-40 xl:w-70 top-[30%] right-[-8%] xl:top-[-4%] xl:right-[-20%]"
            animate={{ y: [0, 15, 0] }}
            transition={{ duration: 6, repeat: Infinity }}
          />

          <motion.img
            src="/images/element4.png"
            className="absolute w-24 sm:w-28 md:w-32 lg:w-40 xl:w-70 bottom-[-20%] left-[-10%] xl:bottom-[-17%] xl:left-[4%]"
            animate={{ x: [0, 10, 0], y: [0, -10, 0] }}
            transition={{ duration: 7, repeat: Infinity }}
          />

          <motion.img
            src="/images/element5.png"
            className="absolute w-16 sm:w-20 md:w-32 lg:w-36 xl:w-40 bottom-[16%] left-[3%] xl:bottom-[15%] xl:left-[46%]"
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 4.5, repeat: Infinity }}
          />

          <motion.img
            src="/images/element6.png"
            className="absolute w-20 sm:w-24 md:w-33 lg:w-36 xl:w-40 bottom-[2%] right-[-6%] xl:bottom-[4%] xl:right-[-15%]"
            animate={{ rotate: [0, 8, 0] }}
            transition={{ duration: 5, repeat: Infinity }}
          />
        </div>
      </div>

      {/* BACKGROUND BLUR */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-blue-100 rounded-full blur-[150px] opacity-20 -z-10"></div>
    </section>
  );
}