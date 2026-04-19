"use client";

import { motion } from 'framer-motion';

export default function Skills() {

  const cardVariants = {
    initial: (bgColor: string) => ({
      backgroundColor: bgColor,
      y: 0,
      scale: 1,
    }),
    hover: (hoverColor: string) => ({
      backgroundColor: hoverColor,
      y: -10,
      scale: 1.02,
      transition: { 
        type: "spring", 
        stiffness: 400, 
        damping: 15,
        backgroundColor: { duration: 0.4, ease: "easeInOut" } 
      }
    })
  };


  return (
    <section id="skills" className="py-16 md:py-24 bg-white relative overflow-hidden font-avant">
      
      {/* TOP CONTENT */}
      <div className="max-w-7xl mx-auto text-center mb-6 md:mb-10 relative z-20">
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
          className="text-[11px] md:text-[15px] max-w-5xl mx-auto text-[#0A2373]/80 leading6-relaxed px-8 md:px-4"
        >
          My skill set combines design and development to deliver seamless digital experiences. I specialize in 
          crafting intuitive UI/UX, building responsive web applications, and supporting projects with the right 
          tools and agile methodologies—ensuring both creativity and functionality work hand in hand.
        </motion.p>
      </div>

      {/* GRID */}
      <div className="max-w-7xl mx-auto text-center relative z-50">
        <div className="grid md:grid-cols-5 gap-6 md:gap-4 px-4 md:px-0 max-w-8xl mx-auto">

          {/* UI / UX */}
            <div className="md:col-span-2 
  bg-gradient-to-b from-[#1D40AF] to-[#172554]
  bg-[length:100%_200%] bg-top hover:bg-bottom
  transition-all duration-500 ease-in-out hover:scale-[1.02]
  p-6 md:p-8 rounded-[30px] md:rounded-[40px] text-white shadow-2xl 
  min-h-[260px] md:min-h-[300px] flex items-center">
            <div className="flex flex-col md:flex-row justify-between w-full gap-6 md:gap-8">
              <h3 className="text-[24px] md:text-[36px] font-avant-bold leading-tight md:w-[40%] flex items-center">
                <span className="w-full">
                  <span className="block text-left">UI / UX & Graphic Design</span>
                </span>
              </h3>

              <div className="grid grid-cols-1 gap-y-5 md:gap-y-6 md:w-[40%] text-sm md:text-base">
                <div className="flex items-center gap-3"><img src="images/icons/figma.svg" className="w-5 h-5 md:w-6 md:h-6" /> Figma</div>
                <div className="flex items-center gap-3"><img src="images/icons/blender.svg" className="w-5 h-5 md:w-6 md:h-6" /> Blender</div>
                <div className="flex items-center gap-3"><img src="images/icons/adobe ps.svg" className="w-5 h-5 md:w-6 md:h-6" /> Adobe Photoshop</div>
                <div className="flex items-center gap-3"><img src="images/icons/canva-icon.svg" className="w-5 h-5 md:w-6 md:h-6" /> Canva</div>
              </div>
            </div>
          </div>

          {/* WEB DEV */}
          <div className="md:col-span-3 
bg-gradient-to-b from-[#020617] to-[#111827]
bg-[length:100%_200%] bg-top hover:bg-bottom
transition-all duration-500 ease-in-out hover:scale-[1.02]
p-6 md:p-8 rounded-[30px] md:rounded-[40px] text-white shadow-2xl 
min-h-[260px] md:min-h-[300px] flex items-center">
            <div className="flex flex-col md:flex-row justify-between w-full gap-6 md:gap-8">
              <h3 className="text-[24px] md:text-[36px] font-avant-bold leading-tight md:w-[65%] flex items-center">
                <span className="w-full">
                  <span className="block text-left">Web Development</span>
                </span>
              </h3>

              <div className="grid grid-cols-2 gap-x-8 gap-y-5 md:gap-x-10 md:gap-y-6 md:w-[65%] text-sm md:text-base">
                <div className="flex items-center gap-3"><img src="images/icons/html5.svg" className="w-5 h-5 md:w-6 md:h-6" /> HTML</div>
                <div className="flex items-center gap-3"><img src="images/icons/bootstrap.svg" className="w-5 h-5 md:w-6 md:h-6" /> Bootstrap</div>
                <div className="flex items-center gap-3"><img src="images/icons/css3.svg" className="w-5 h-5 md:w-6 md:h-6" /> CSS</div>
                <div className="flex items-center gap-3"><img src="images/icons/typescript.svg" className="w-5 h-5 md:w-6 md:h-6" /> Typescript</div>
                <div className="flex items-center gap-3"><img src="images/icons/javascript.svg" className="w-5 h-5 md:w-6 md:h-6" /> Javascript</div>
                <div className="flex items-center gap-3"><img src="images/icons/nextjs.svg" className="w-5 h-5 md:w-6 md:h-6" /> Next.js</div>
                <div className="flex items-center gap-3 col-span-2 md:col-span-1"><img src="images/icons/tailwind.svg" className="w-5 h-5 md:w-6 md:h-6" /> Tailwind</div>
              </div>
            </div>
          </div>

          {/* TOOLS */}
          <div className="md:col-span-3 
bg-gradient-to-b from-[#0A194E] to-[#142A7A]
bg-[length:100%_200%] bg-top hover:bg-bottom
transition-all duration-500 ease-in-out hover:scale-[1.02]
p-6 md:p-8 rounded-[30px] md:rounded-[40px] text-white shadow-2xl 
min-h-[260px] md:min-h-[300px] flex items-center">
            <div className="flex flex-col md:flex-row justify-between w-full gap-6 md:gap-8">
              
              <h3 className="text-[24px] md:text-[36px] font-avant-bold leading-tight md:w-[30%] flex items-center">
                <span>Tools</span>
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-5 md:gap-x-12 md:gap-y-6 md:w-[65%] text-sm md:text-base">
                <div className="flex items-center gap-3">
                  <img src="images/icons/vs code.svg" className="w-5 h-5 md:w-6 md:h-6" /> Visual Studio Code
                </div>
                <div className="flex items-center gap-3">
                  <img src="images/icons/trello.svg" className="w-5 h-5 md:w-6 md:h-6" /> Trello
                </div>
                <div className="flex items-center gap-3">
                  <img src="images/icons/github-white.svg" className="w-5 h-5 md:w-6 md:h-6" /> Github
                </div>
                <div className="flex items-center gap-3">
                  <img src="images/icons/slack.svg" className="w-5 h-5 md:w-6 md:h-6" /> Slack
                </div>
                <div className="flex items-center gap-3">
                  <img src="images/icons/notion-white.png" className="w-5 h-5 md:w-6 md:h-6" /> Notion
                </div>
                <div className="flex items-center gap-3">
                  <img src="images/icons/office.svg" className="w-5 h-5 md:w-6 md:h-6" /> Microsoft Office
                </div>
                <div className="flex items-center gap-3 md:col-span-1">
                  <img src="images/icons/jira.svg" className="w-5 h-5 md:w-6 md:h-6" /> JIRA
                </div>
              </div>

            </div>
          </div>

          {/* PROJECT MANAGEMENT */}
          <div className="md:col-span-2 
bg-gradient-to-b from-[#DDE2F6] to-[#C7D2FE]
bg-[length:100%_200%] bg-top hover:bg-bottom
transition-all duration-500 ease-in-out hover:scale-[1.02]
p-6 md:p-8 rounded-[30px] md:rounded-[40px] text-[#0A2373] shadow-2xl 
min-h-[200px] md:min-h-[300px] flex items-center">
            <div className="flex flex-col md:flex-row justify-between w-full gap-6 md:gap-8">
              <h3 className="text-[24px] md:text-[36px] font-avant-bold leading-tight md:w-[50%] flex items-center">
                <span className="w-full">
                  <span className="block text-left">Project Management Methoodologies</span>
                </span>
              </h3>

              <div className="md:w-[30%] w-[10%] flex flex-col justify-center gap-3 md:gap-4 text-base md:text-lg text-lg">
                <p>Agile</p>
                <p>Scrum</p>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* BACKGROUND GLOW */}
      <div className="absolute inset-0 flex z-0 items-start justify-end pr-[10%] hidden lg:flex">
        <div
          className="w-[85%] h-[85%] rounded-full blur-[70px] translate-y-[25%]"
          style={{
            background:
              "radial-gradient(circle, rgba(19, 84, 206, 0.75) 20%, rgba(45, 106, 204, 0.55) 40%, rgba(25, 89, 167, 0.3) 70%, transparent 100%)",
          }}
        />
      </div>

      {/* FLOATING ELEMENTS */}
      <div className="absolute inset-0 z-50 md:z-0 pointer-events-none">
        <motion.img src="/images/element6.png" className="absolute w-24 md:w-35 top-10 md:top-[15%] left-[-13%] md:left-[8%]" />
        <motion.img src="/images/element4 2.png" className="absolute w-28 md:w-100 top-[-3%] md:top-[-6%] right-[-9%] md:right-[-5%]" />
        <motion.img src="/images/element10.png" className="absolute w-32 md:w-88 bottom-[-2%] md:bottom-[-4%] left-[-13%] md:left-[-4%]" />
        <motion.img src="/images/element5.png" className="absolute w-28 md:w-48 bottom-[43%] md:bottom-[30] right-[-7%] md:right-[2%]" />
      </div>

    </section>
  );
}