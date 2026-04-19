"use client";

import { motion } from "framer-motion";
import localFont from "next/font/local";
import Navbar from './Components/navbar';
import Hero from './Components/hero'; 
import About from './Components/about';
import Skills from './Components/skills';
import Portfolio from './Components/portfolio';
import Contact from './Components/contact';

// --- FONT LOADING ---
const avantGarde = localFont({
  src: "./fonts/avantGarde.otf",
  variable: "--font-avant-garde",
});

const avantBold = localFont({
  src: "./fonts/ITC Avant Garde Gothic Bold.otf",
  variable: "--font-avant-bold",
});

const kohSantep = localFont({
  src: "./fonts/KohSantepheap-Bold.ttf",
  variable: "--font-koh-santep",
});

const Koulen = localFont({
  src: "./fonts/Koulen.ttf",
  variable: "--font-Koulen",
});

const robotoFlex = localFont({
  src: "./fonts/RobotoFlex-VariableFont.ttf",
  variable: "--font-roboto-flex",
});

const mohave = localFont({
  src: "./fonts/Mohave-Regular.otf",
  variable: "--font-mohave",
});

const libreBodoni = localFont({
  src: "./fonts/libre-bodoni.otf",
  display: "swap",
  variable: "--font-libre-bodoni",
});

const londrinaSketch = localFont({
  src: "./fonts/LondrinaSketch-Regular.ttf",
  display: "swap",
  variable: "--font-londrina-sketch",
});

// --- ANIMATION VARIANTS ---
const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export default function Home() {
  return (
    <main
      className={`w-full min-h-screen overflow-hidden bg-[#F5F7FA] text-[#1A2B4C] ${avantGarde.variable} ${libreBodoni.variable} ${mohave.variable} ${kohSantep.variable} ${Koulen.variable} ${avantBold.variable} ${robotoFlex.variable} ${londrinaSketch.variable} font-sans`}
    >
      {/* 1. HERO SECTION */}
      <Hero />

      {/* 2. MAIN CONTENT WRAPPER */}
      <div className="relative bg-[#FFFFFF] overflow-hidden">
        <Navbar />

        {/* BACKGROUND GLOWS (Floating Circles) */}
        <div className="absolute top-0 left-0 w-full h-full z-0 pointer-events-none">
          {[
            { size: 400, top: "10%", left: "10%" },
            { size: 300, top: "40%", left: "70%" },
            { size: 350, top: "70%", left: "30%" },
          ].map((circle, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full bg-blue-400 opacity-20 blur-3xl"
              style={{
                width: circle.size,
                height: circle.size,
                top: circle.top,
                left: circle.left,
              }}
              animate={{ y: [0, -30, 0] }}
              transition={{
                duration: 10 + i * 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          ))}
        </div>

        {/* SECTIONS MAPPED TO YOUR COMPONENTS */}
        <div className="relative z-10 w-full">
          
          <motion.div 
            className="backdrop-blur-sm"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
          >
            <About />
          </motion.div>

          <motion.div 
            className="backdrop-blur-sm"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
          >
            <Skills />
          </motion.div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
          >
            <Portfolio />
          </motion.div>

          <motion.div 
            className="backdrop-blur-sm"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
          >
            <Contact />
          </motion.div>

        </div>
      </div>

      {/* 3. FOOTER */}
      <footer className="relative z-10 bg-white border-t border-black/10 py-8">
        <div className="container mx-auto px-6 text-center text-[#1A2B4C]/70 text-sm font-medium">
          <p>
            © {new Date().getFullYear()} Cris Sauquillo. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}