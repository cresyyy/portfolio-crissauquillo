"use client";

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "About Me", href: "about" }, 
    { name: "Skills", href: "skills" },    
    { name: "Portfolio", href: "portfolio" },
    { name: "Contact Me", href: "contact" },
  ];

  // Custom Scroll Handler
  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>, id: string) => {
    e.preventDefault(); 
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
    setIsOpen(false);
  };

  return (
    <div className="fixed top-3 w-full flex justify-center z-50 px-2 font-sans">
      <nav className="w-full max-w-7xl bg-white/25 backdrop-blur-md border border-white/20 shadow-[0_8px_32px_rgba(0,0,0,0.08)] rounded-full px-4 py-3 grid grid-cols-2 md:grid-cols-3 items-center relative">
        
        {/* LOGO */}
        <div className="tracking-tighter">
          <a 
            href="/" 
            onClick={(e) => handleScroll(e, "hero")} 
            className="transition font-avant cursor-pointer inline-block"
          >
            <img
              src="/images/icons/logo1.png"
              className="h-8 w-auto"
            />
          </a>
        </div>
        
        {/* 2. DESKTOP LINKS */}
        <div className="hidden md:flex gap-14 justify-center items-center text-xl text-[#0A2373]">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={`#${link.href}`}
              onClick={(e) => handleScroll(e, link.href)}
              className="hover:text-brand-blue transition font-bold font-avant whitespace-nowrap cursor-pointer"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* 3. BUTTON & HAMBURGER */}
        <div className="flex justify-end items-center gap-4">
          <a 
            href="/files/Resume-Sauquillo.pdf" 
            download="Resume-Sauquillo.pdf"
            className="hidden md:block bg-brand-blue text-white px-3 py-2 rounded-full text-sm font-bold hover:bg-[#204CCD] whitespace-nowrap"
          >
            Download Resume
          </a>

          
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-brand-dark focus:outline-none"
          >
            <div className="w-6 h-5 text-[#0A2373] relative flex flex-col justify-between">   
              {/* Close */}
              <span className={`w-full h-0.5 bg-current transition-all ${isOpen ? 'rotate-40 translate-y-2' : ''}`} /> 
              <span className={`w-full h-0.5 bg-current transition-all ${isOpen ? 'opacity-0' : ''}`} />
              <span className={`w-full h-0.5 bg-current transition-all ${isOpen ? '-rotate-40 -translate-y-2' : ''}`} />
            </div>
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-20 inset-x-2 bg-white/95 backdrop-blur-xl rounded-2xl p-4 shadow-2xl md:hidden flex flex-col items-center gap-6 z-40 border border-gray-100 w-[96%] md:w-[70%]"
          >
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={`#${link.href}`} 
                onClick={(e) => handleScroll(e, link.href)}
                className="text-lg font-bold text-brand-dark hover:text-brand-blue transition font-avant cursor-pointer"
              >
                {link.name}
              </a>
            ))}
            <a 
              href="/files/Resume-Sauquillo.pdf" 
              download="Resume-Sauquillo.pdf"
              className="w-full text-center bg-brand-blue text-white px-4 py-4 rounded-2xl font-bold shadow-lg"
            >
              Download Resume
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}