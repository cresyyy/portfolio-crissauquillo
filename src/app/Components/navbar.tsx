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
    <div className="fixed top-0 left-0 w-full z-50 font-sans">
      
      <nav className="relative w-full 
        bg-gradient-to-b from-[#123498]/95 to-[#061132]/95
        backdrop-blur-xl
        shadow-[0_4px_20px_rgba(0,0,0,0.2)] 
        px-4 md:px-8 py-3 
        grid grid-cols-2 lg:grid-cols-3 items-center
        before:absolute before:inset-0 
        before:pointer-events-none"
      >
        
        {/* LOGO */}
        <div className="tracking-tighter">
          <Link
            href="/"
            onClick={(e) => handleScroll(e, "hero")}
            className="cursor-pointer inline-block"
          >
            <img
              src="/images/icons/logo-white.png"
              alt="Cris Sauquillo logo"
              className="h-9 w-auto"
            />
          </Link>
        </div>
        
        {/* DESKTOP LINKS */}
        <div className="hidden lg:flex gap-8 xl:gap-14 justify-center items-center text-lg xl:text-xl text-white">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={`#${link.href}`}
              onClick={(e) => handleScroll(e, link.href)}
              className="hover:text-white/100 hover:font-bold transition font-regular font-avant whitespace-nowrap cursor-pointer tracking-[0.1em]"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* BUTTON & HAMBURGER */}
        <div className="flex justify-end items-center gap-4">
          <a 
            href="/files/Sauquillo-Resume.pdf" 
            download="Resume-Sauquillo.pdf"
            className="hidden sm:block bg-white text-[#0A2373] px-3 py-2 rounded-full text-sm font-bold hover:bg-white/90 transition whitespace-nowrap"
          >
            Download Resume
          </a>

          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 text-white focus:outline-none"
          >
            <div className="w-6 h-5 relative flex flex-col justify-between">   
              <span className={`w-full h-0.5 bg-current transition-all ${isOpen ? 'rotate-40 translate-y-2' : ''}`} /> 
              <span className={`w-full h-0.5 bg-current transition-all ${isOpen ? 'opacity-0' : ''}`} />
              <span className={`w-full h-0.5 bg-current transition-all ${isOpen ? '-rotate-40 -translate-y-2' : ''}`} />
            </div>
          </button>
        </div>
      </nav>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="w-full 
              bg-gradient-to-b from-[#061132]/95 to-[#123498]/95
              backdrop-blur-xl border-b
              px-6 py-6 
              flex flex-col items-center gap-6 
              lg:hidden"
          >
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={`#${link.href}`} 
                onClick={(e) => handleScroll(e, link.href)}
                className="text-lg font-regular text-white hover:text-white/70 hover:font-bold transition font-avant cursor-pointer tracking-[0.1em]"
              >
                {link.name}
              </a>
            ))}

            <a 
              href="/files/Sauquillo-Resume.pdf" 
              download="Resume-Sauquillo.pdf"
              className="w-full text-center bg-white text-[#0A2373] px-4 py-4 rounded-2xl font-bold shadow-lg hover:bg-white/90 transition"
            >
              Download Resume
            </a>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}