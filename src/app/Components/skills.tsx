"use client";

import { motion } from "framer-motion";

export default function Skills() {
  return (
    <section
      id="skills"
      className="py-16 md:py-24 bg-white relative overflow-hidden font-avant"
    >
      {/* TOP CONTENT */}
      <div className="max-w-7xl mx-auto text-center mb-6 md:mb-10 relative z-30">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-5xl md:text-6xl font-bold mb-3 text-[#0A2373] font-avant-bold"
        >
          Skills
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-[11px] md:text-[14px] max-w-5xl mx-auto text-[#0A2373]/80 leading-relaxed px-6 md:px-4"
        >
          My skill set combines design and development to deliver seamless digital experiences. I specialize in
          crafting intuitive UI/UX, building responsive web applications, and supporting projects with the right
          tools and agile methodologies—ensuring both creativity and functionality work hand in hand.
        </motion.p>
      </div>

      {/* GRID */}
      <div className="max-w-7xl mx-auto relative z-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-5 md:gap-5 lg:gap-4 px-4 md:px-8 lg:px-12 xl:px-0">

          {/* UI / UX */}
          <div className="md:col-span-1 lg:col-span-2 bg-gradient-to-b from-[#1D40AF] to-[#172554]
          p-5 md:p-6 lg:p-8 rounded-[30px] md:rounded-[40px] text-white shadow-2xl min-h-[260px] flex items-center
          transition-transform duration-300 ease-out will-change-transform hover:scale-[1.03]">

            <div className="flex flex-col lg:flex-row w-full gap-5">
              
              <h3 className="text-[22px] md:text-[26px] lg:text-[36px]
              font-avant-bold leading-tight w-full text-left flex items-start">
                UI / UX & Graphic Design
              </h3>

              <div className="grid grid-cols-1 gap-y-4 w-full text-xs md:text-sm lg:text-base text-left">
                {[
                  ["figma.svg", "Figma"],
                  ["blender.svg", "Blender"],
                  ["adobe ps.svg", "Adobe Photoshop"],
                  ["canva-icon.svg", "Canva"],
                ].map(([icon, label]) => (
                  <div key={label} className="flex items-center gap-2">
                    <img src={`images/icons/${icon}`} className="w-4 h-4 md:w-5 md:h-5 lg:w-6 lg:h-6" />
                    {label}
                  </div>
                ))}
              </div>

            </div>
          </div>

          {/* WEB DEV */}
          <div className="md:col-span-1 lg:col-span-3 bg-gradient-to-b from-[#020617] to-[#293858]
          p-5 md:p-6 lg:p-8 rounded-[30px] md:rounded-[40px] text-white shadow-2xl min-h-[260px] flex items-center
          transition-transform duration-300 ease-out will-change-transform hover:scale-[1.03]">

            <div className="flex flex-col lg:flex-row w-full gap-5">
              
              <h3 className="text-[22px] md:text-[26px] lg:text-[36px]
              font-avant-bold leading-tight w-full text-left flex items-start">
                Web Development
              </h3>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-6 gap-y-4 w-full text-xs md:text-sm lg:text-base text-left">
                {[
                  ["html5.svg", "HTML"],
                  ["bootstrap.svg", "Bootstrap"],
                  ["css3.svg", "CSS"],
                  ["typescript.svg", "Typescript"],
                  ["javascript.svg", "Javascript"],
                  ["nextjs.svg", "Next.js"],
                  ["tailwind.svg", "Tailwind"],
                ].map(([icon, label]) => (
                  <div key={label} className="flex items-center gap-2">
                    <img src={`images/icons/${icon}`} className="w-4 h-4 md:w-5 md:h-5 lg:w-6 lg:h-6" />
                    {label}
                  </div>
                ))}
              </div>

            </div>
          </div>

          {/* TOOLS */}
          <div className="md:col-span-1 lg:col-span-3 bg-gradient-to-b from-[#0A194E] to-[#142A7A]
          p-5 md:p-6 lg:p-8 rounded-[30px] md:rounded-[40px] text-white shadow-2xl min-h-[260px] flex items-center
          transition-transform duration-300 ease-out will-change-transform hover:scale-[1.03]">

            <div className="flex flex-col lg:flex-row w-full gap-5">
              
              <h3 className="text-[22px] md:text-[26px] lg:text-[36px]
              font-avant-bold leading-tight w-full text-left flex items-start">
                Tools
              </h3>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-6 gap-y-4 w-full text-xs md:text-sm lg:text-base text-left">
                {[
                  ["vs code.svg", "Visual Studio Code"],
                  ["trello.svg", "Trello"],
                  ["github-white.svg", "Github"],
                  ["slack.svg", "Slack"],
                  ["notion-white.png", "Notion"],
                  ["office.svg", "Microsoft Office"],
                  ["jira.svg", "JIRA"],
                ].map(([icon, label]) => (
                  <div key={label} className="flex items-center gap-2">
                    <img src={`images/icons/${icon}`} className="w-4 h-4 md:w-5 md:h-5 lg:w-6 lg:h-6" />
                    {label}
                  </div>
                ))}
              </div>

            </div>
          </div>

          {/* PROJECT MANAGEMENT */}
          <div className="md:col-span-1 lg:col-span-2 bg-gradient-to-b from-[#DDE2F6] to-[#afbcee]
          p-5 md:p-6 lg:p-8 rounded-[30px] md:rounded-[40px] text-[#0A2373] shadow-2xl min-h-[200px] flex items-center
          transition-transform duration-300 ease-out will-change-transform hover:scale-[1.03]">

            <div className="flex flex-col lg:flex-row w-full gap-5">
              
              <h3 className="text-[22px] md:text-[26px] lg:text-[36px]
              font-avant-bold leading-tight w-full text-left flex items-start">
                Project Management Methodologies
              </h3>

              <div className="flex flex-col gap-2 text-sm md:text-base lg:text-lg text-left">
                <p>Agile</p>
                <p>Scrum</p>
              </div>

            </div>
          </div>

        </div>
      </div>

      {/* BACKGROUND GLOW */}
      <div className="absolute inset-0 flex z-0 items-start justify-end pr-[10%] lg:flex">
        <div
          className="w-[85%] h-[85%] rounded-full blur-[70px] translate-y-[25%]"
          style={{
            background:
              "radial-gradient(circle, rgba(19, 84, 206, 0.75) 20%, rgba(45, 106, 204, 0.55) 40%, rgba(25, 89, 167, 0.3) 70%, transparent 100%)",
          }}
        />
      </div>

      {/* FLOATING ELEMENTS (NOW SAFE) */}
      <div className="absolute inset-0 z-0 pointer-events-none">

        <motion.img 
          src="/images/element6.png"
          className="absolute 
          md:block
          w-28 md:w-34 lg:w-38 xl:w-40
          top-10 md:top-[4%] lg:top-[4%] xl:top-[6%]
          left-[-16%] md:left-[-5%] lg:left-[2%] xl:left-[5%]" 
        />

        <motion.img 
          src="/images/element4 2.png"
          className="absolute 
          w-48 md:w-62 lg:w-88 xl:w-95
          top-[-3%] md:top-[-9%] lg:top-[-16%] xl:top-[-16%]
          right-[-20%] md:right-[-8%] lg:right-[-8%]" 
        />

        <motion.img 
          src="/images/element10.png"
          className="absolute 
          w-32 md:w-56 lg:w-78 xl:w-86
          bottom-[-2%] md:bottom-0 lg:bottom-[-8%]
          left-[-13%] md:left-[-6%] lg:left-[-4%]" 
        />

        <motion.img 
          src="/images/element5.png"
          className="absolute 
          md:block
          w-28 md:w-36 lg:w-48
          bottom-[43%] md:bottom-[34%] lg:bottom-[15%]
          right-[-7%] md:right-0 lg:right-[2%]" 
        />

      </div>
    </section>
  );
}