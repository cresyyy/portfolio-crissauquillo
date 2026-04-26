"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { createPortal } from "react-dom";

type Project = {
  title: string;
  tags: string[];
  img: string;
  fullImg: string;
  desc: string;
};

// 1. DATA ARRAYS
const UI_PROJECTS: Project[] = [
  {
    title: "RealHomes Property, Inc.",
    tags: ["UI/UX Design", "Web Design", "Mobile Design", "Wireframe"],
    img: "/images/RealHomes.png",
    fullImg: "/images/Realhomes-1.png",
    desc: "A real estate platform that simplifies property search, listing, and management with an intuitive and responsive user experience.",
  },
  {
    title: "RePay Digital Solutions",
    tags: ["UI/UX Design", "Web Design", "Mobile Design", "Wireframe"],
    img: "/images/RePay.png",
    fullImg: "/images/Repay-1.png",
    desc: "An e-wallet platform for consumers and merchants, enabling seamless transactions and service management through a clean dashboard.",
  },
  {
    title: "MODERA",
    tags: ["UI/UX Design", "Mobile Design", "Practice Design", "Wireframe"],
    img: "/images/Modera.png",
    fullImg: "/images/Modera-1.png",
    desc: "A modern fashion mobile app delivering a visually engaging and personalized shopping experience.",
  },
  {
    title: "CrowdEye",
    tags: ["UI/UX Design", "Mobile Design", "Practice Design", "Wireframe"],
    img: "/images/crowdEye.png",
    fullImg: "/images/CrowdEye-1.png",
    desc: "A smartphone app that helps travelers discover less congested spots to spend their vacation time.",
  },
  {
    title: "PrimeHaven Realty",
    tags: ["UI/UX Design", "Web Design", "Practice Design", "Wireframe"],
    img: "/images/PrimeHaven.png",
    fullImg: "/images/PrimeHaven-1.png",
    desc: "A premium property listing website showcasing luxury real estate through elegant design and intuitive browsing.",
  },
  {
    title: "SportHub",
    tags: ["UI/UX Design", "Web Design", "Mobile Design", "Practice Design", "Wireframe"],
    img: "/images/SportHub.png",
    fullImg: "/images/SportHub-1.png",
    desc: "An online retailer offering a wide range of quality sports gear, apparel, and equipment for athletes.",
  },
  {
    title: "The Clan Experience",
    tags: ["UI/UX Design", "Web Design", "Mobile Design", "Practice Design", "Wireframe"],
    img: "/images/Clan.png",
    fullImg: "/images/ClanExperience-1.png",
    desc: "A travel company that connects adventurers through curated group tours and cultural discoveries.",
  },
  {
    title: "MISDesk",
    tags: ["UI/UX Design", "Web Design", "Mobile Design", "Wireframe"],
    img: "/images/MISDesk.png",
    fullImg: "/images/MISDesk-1.png",
    desc: "An Issue Resolution Ticketing System designed to track, manage, and resolve user-reported problems efficiently.",
  },
];

const GRAPHIC_PROJECTS: Project[] = [
  {
    title: "Legado Motors Inc.",
    tags: ["Branding", "Graphics", "Illustrations"],
    img: "./images/graphic-LMI.png",
    fullImg: "./images/Graphic-Legado-1.png",
    desc: "A bold brand overhaul featuring dynamic visuals and modern automotive-focused graphics.",
  },
  {
    title: "RealHomes Property Inc.",
    tags: ["Branding", "Graphics", "Illustrations"],
    img: "./images/graphic-RH.png",
    fullImg: "./images/Graphic-RealHomes-1.png",
    desc: "Clean and professional social media templates designed to showcase real estate content effectively.",
  },
  {
    title: "Repay Digital Solutions",
    tags: ["Branding", "Graphics", "Illustrations"],
    img: "./images/graphic-RP.png",
    fullImg: "./images/Graphic-RePay-1.png",
    desc: "Engaging marketing posters crafted to promote digital services with clarity and visual impact.",
  },
];

export default function Portfolio() {
  const [expanded, setExpanded] = useState<{ [key: string]: boolean }>({
    ui: false,
    graphic: false,
  });

  // Modal & Navigation State
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [activeList, setActiveList] = useState<Project[]>([]);
  
  // ZOOM STATE
  const [zoom, setZoom] = useState(1);

  const toggleSection = (section: "ui" | "graphic") => {
    setExpanded((prev) => ({ ...prev, [section]: !prev[section] }));
  };

  const openModal = (index: number, list: Project[]) => {
    setSelectedIndex(index);
    setActiveList(list);
    setZoom(1); // Reset zoom when opening new image
  };

  const closeModal = () => {
    setSelectedIndex(null);
    setZoom(1); // Reset zoom when closing
  };

  const handleNext = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (selectedIndex !== null) {
      setZoom(1); // Reset zoom on transition
      setSelectedIndex((selectedIndex + 1) % activeList.length);
    }
  };

  const handlePrev = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (selectedIndex !== null) {
      setZoom(1); // Reset zoom on transition
      setSelectedIndex((selectedIndex - 1 + activeList.length) % activeList.length);
    }
  };

  // Keyboard Shortcuts
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (selectedIndex === null) return;
      if (e.key === "Escape") closeModal();
      if (e.key === "ArrowRight") {
        setZoom(1);
        setSelectedIndex((current) =>
          current === null ? current : (current + 1) % activeList.length
        );
      }
      if (e.key === "ArrowLeft") {
        setZoom(1);
        setSelectedIndex((current) =>
          current === null ? current : (current - 1 + activeList.length) % activeList.length
        );
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [activeList.length, selectedIndex]);

  // Disable background scroll
  useEffect(() => {
    document.body.style.overflow = selectedIndex !== null ? "hidden" : "auto";
  }, [selectedIndex]);

  return (
    <>
      <section
        id="portfolio"
        className="relative bg-gradient-to-b from-[#123498] to-[#061132] text-[#DDE2F6] overflow-hidden"
      >
        {/* BACKGROUND ELEMENTS */}
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          <motion.img
            src="/images/element1.png"
            className="absolute w-65 md:w-90 top-[-56] md:top-[-65] right-[-15%] md:right-[-5%] opacity-20"
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.img
            src="/images/element5.png"
            className="absolute w-52 md:w-90 top-[1000] md:top-[900] right-[-20%] md:right-[-6%] opacity-20"
            transition={{ duration: 8, repeat: Infinity }}
          />
          <motion.img
            src="/images/element6.png"
            className="absolute w-50 md:w-90 top-[450] md:top-[300] left-[-30%] md:left-[-6%] opacity-20"
            transition={{ duration: 10, repeat: Infinity }}
          />
        </div>

        {/* MAIN CONTENT */}

        <div className="max-w-7xl mx-auto px-6 py-20 relative z-10">
          {/* HEADER */}
                    {/* TOP CONTENT */}
      <div className="max-w-7xl mx-auto text-center mb-6 md:mb-10 relative z-20">
        <motion.h1 
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-5xl md:text-6xl font-bold mb-3 text-[#DDE2F6] font-avant-bold"
        >
          Portfolio
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-[11px] md:text-[14px] max-w-5xl mx-auto text-[#DDE2F6]/80 leading-relaxed px-6 md:px-4 font-avant"
        >
          This portfolio showcases a collection of my work in UI/UX design, web development, and graphic design. 
              Each project reflects my approach to problem-solving, attention to detail, and commitment to delivering 
              user-focused solutions through thoughtful design and development.
        </motion.p>
      </div>

          {/* UI SECTION */}
          <div className="flex flex-col lg:flex-row-reverse items-center gap-8 md:gap-12 lg:gap-16 py-10 md:py-16">
            <div className="w-full lg:w-1/2">
              <motion.img
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                src="./images/UI.png"
                alt="UI Section"
                className="rounded-2xl w-full h-auto"
              />
            </div>
            <div className="lg:w-1/2 max-w-2xl lg:max-w-lg text-center lg:text-left">
              <h3 className="text-3xl font-bold mb-4">UI Websites & Mobile</h3>
              <p className="text-blue-100 mb-8 leading-relaxed">
                Crafting intuitive digital experiences across web and mobile platforms.
              </p>
              <button
                onClick={() => toggleSection("ui")}
                className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-blue-50 text-[#123498] font-bold hover:bg-white transition active:scale-95"
              >
                {expanded.ui ? "Hide Works" : "Show Works"}
                <motion.svg
                  animate={{ rotate: expanded.ui ? 180 : 0 }}
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M19 9l-7 7-7-7" />
                </motion.svg>
              </button>
            </div>
          </div>

          {/* UI GRID */}
          <AnimatePresence>
            {expanded.ui && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden mb-16"
              >
                <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-6 lg:gap-8 py-10">
                  {UI_PROJECTS.map((project, idx) => (
                    <ProjectCard
                      key={idx}
                      {...project}
                      onClick={() => openModal(idx, UI_PROJECTS)}
                    />
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="border-t border-white/10 my-10"></div>

          {/* GRAPHIC SECTION */}
          <div className="flex flex-col lg:flex-row items-center gap-8 md:gap-12 lg:gap-16 py-10 md:py-16">
            <div className="w-full lg:w-1/2">
              <img src="./images/Graphic.png" alt="Graphic Section" className="rounded-2xl w-full h-auto" />
            </div>
            <div className="lg:w-1/2 max-w-2xl lg:max-w-lg text-center lg:text-left">
              <h3 className="text-3xl font-bold mb-4">Graphic Designs</h3>
              <p className="text-blue-100 mb-8 leading-relaxed">
                Visual identities and creative assets that bring brands to life.
              </p>
              <button
                onClick={() => toggleSection("graphic")}
                className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-blue-50 text-[#123498] font-bold hover:bg-white transition active:scale-95"
              >
                {expanded.graphic ? "Hide Works" : "Show Works"}
                <motion.svg
                  animate={{ rotate: expanded.graphic ? 180 : 0 }}
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M19 9l-7 7-7-7" />
                </motion.svg>
              </button>
            </div>
          </div>

          {/* GRAPHIC GRID */}
          <AnimatePresence>
            {expanded.graphic && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-6 lg:gap-8 py-10">
                  {GRAPHIC_PROJECTS.map((project, idx) => (
                    <ProjectCard
                      key={idx}
                      {...project}
                      onClick={() => openModal(idx, GRAPHIC_PROJECTS)}
                    />
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

     {/* IMAGE MODAL PORTAL */}
      {selectedIndex !== null &&
        createPortal(
          <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 md:p-10 touch-none">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedIndex}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="relative w-full h-full flex items-center justify-center"
              >
                {/* Overlay */}
                <div className="absolute inset-0" onClick={closeModal} />

                {/* TOOLBAR */}
                <div className="fixed top-6 right-6 z-[120] flex items-center gap-4">
                  <div className="hidden md:flex items-center bg-white/10 backdrop-blur-md rounded-full p-1 border border-white/20">
                    <button 
                      onClick={(e) => { e.stopPropagation(); setZoom(Math.max(1, zoom - 0.5)); }}
                      className="p-2 text-white hover:bg-white/20 rounded-full transition"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 12H4"/></svg>
                    </button>
                    <span className="text-white text-xs font-mono w-12 text-center">{Math.round(zoom * 100)}%</span>
                    <button 
                      onClick={(e) => { e.stopPropagation(); setZoom(Math.min(3, zoom + 0.5)); }}
                      className="p-2 text-white hover:bg-white/20 rounded-full transition"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"/></svg>
                    </button>
                  </div>
                  <button className="text-white text-4xl font-light hover:text-gray-300 transition" onClick={closeModal}>✕</button>
                </div>

                {/* Navigation */}
                <button className="absolute left-2 md:left-10 z-[110] p-3 text-white bg-white/5 hover:bg-white/20 rounded-full transition" onClick={(e) => { e.stopPropagation(); handlePrev(); }}>
                  <svg className="w-6 h-6 md:w-8 md:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" /></svg>
                </button>
                <button className="absolute right-2 md:right-10 z-[110] p-3 text-white bg-white/5 hover:bg-white/20 rounded-full transition" onClick={(e) => { e.stopPropagation(); handleNext(); }}>
                  <svg className="w-6 h-6 md:w-8 md:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
                </button>

                {/* Scrollable/Pinchable Container */}
                <div
                  className="relative z-[105] w-full h-full flex flex-col items-center justify-start overflow-auto no-scrollbar cursor-grab active:cursor-grabbing"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="min-h-full flex flex-col items-center py-2 px-4">
                    <motion.div 
                      className="relative flex flex-col items-center"
                      style={{ scale: zoom }}
                      onDoubleClick={() => setZoom(zoom === 1 ? 2 : 1)}
                      // Enable dragging when zoomed in
                      drag={zoom > 1}
                      dragConstraints={{ left: -200, right: 200, top: -200, bottom: 200 }}
                      dragElastic={0.1}
                    >
                      <img
                        src={activeList[selectedIndex].fullImg}
                        alt={activeList[selectedIndex].title}
                        className="max-w-[90vw] md:max-w-4xl h-auto rounded-lg shadow-2xl border border-white/10 pointer-events-none"
                      />

                      {/* Caption - only show when not zoomed */}
                      <div className={`mt-10 text-center transition-opacity duration-300 ${zoom > 1 ? 'opacity-0' : 'opacity-100'}`}>
                        <h4 className="text-xl md:text-2xl font-bold text-white mb-2">{activeList[selectedIndex].title}</h4>
                        <p className="text-gray-400 text-sm md:text-base max-w-2xl px-4">{activeList[selectedIndex].desc}</p>
                      </div>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>,
          document.body
        )}
    </>
  );
}

// COMPACT CARD COMPONENT
function ProjectCard({
  title,
  tags,
  img,
  desc,
  onClick,
}: Project & { onClick: () => void }) {
  return (
    <div
      onClick={onClick}
      className="bg-white rounded-2xl md:rounded-3xl overflow-hidden shadow-xl group cursor-pointer flex flex-col h-full hover:shadow-2xl transition-all duration-300"
    >
      <div className="p-2 md:p-4">
        <div className="flex items-center justify-center rounded-xl md:rounded-2xl h-32 md:h-48 overflow-hidden bg-gray-50">
          <img
            src={img}
            alt={title}
            className="object-contain w-full h-full group-hover:scale-105 transition-transform duration-500 p-2"
          />
        </div>
      </div>

      <div className="px-3 pb-4 md:px-6 md:pb-6 text-[#123498] flex-grow">
        <div className="flex flex-wrap gap-1 mb-2 md:mb-3">
          {tags.map((tag: string) => (
            <span
              key={tag}
              className="text-[7px] md:text-[10px] font-bold px-2 py-0.5 rounded-full border border-blue-100 bg-blue-50/50 uppercase tracking-tighter"
            >
              {tag}
            </span>
          ))}
        </div>

        <h4 className="text-sm md:text-xl font-bold font-avant-bold leading-tight line-clamp-3">
          {title}
        </h4>

        <p className="text-[10px] md:text-xs text-blue-800/60 mt-1 md:mt-2 line-clamp-3">
          {desc}
        </p>
      </div>
    </div>
  );
}
