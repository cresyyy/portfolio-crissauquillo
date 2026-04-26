import { motion } from 'framer-motion';
export default function About() {
    return (
      <section id="about" className="bg-gradient-to-b from-[#123498] to-[#061132] min-h-screen flex items-center pt-12 pb-20 md:py-20 relative overflow-hidden text-white">
        
        {/* 1. BACKGROUND LARGE TEXT (The "Designer" labels) */}
        <div className="absolute inset-0 z-0 pointer-events-none select-none text-[#DDE2F6] leading-none">

          {/* TOP LEFT (UI/UX DESIGNER) */}
          <div className="
            /* Mobile (<640px) */
            absolute top-[70%] left-0 flex flex-col items-start text-left

            /* Small tablet (640px–767px) — catches the 753px problem */
             sm:top-[59%] sm:left-0 sm:items-start sm:text-left

            /* Tablet (768px+) */
            md:top-[40%] md:left-0 md:items-start md:text-left

            /* Desktop (1024px+) */
            lg:top-[23%] lg:left-0
          ">
            <h2 className="text-[16vw] sm:text-[16vw] md:text-[18vw] lg:text-[13vw] font-koh-santep opacity-100">UI/UX</h2> 
            <h2 className="text-[14vw] sm:text-[14vw] md:text-[16vw] lg:text-[12vw] font-Koulen -mt-2 md:-mt-3 lg:-mt-4 opacity-100">DESIGNER</h2>
          </div>

          {/* BOTTOM RIGHT (GRAPHIC DESIGNER) */}
          <div className="
            /* Mobile (<640px) */
            absolute bottom-[2%] right-0 flex flex-col items-end text-right

            /* Small tablet (640px–767px) */
            sm:bottom-[1%] sm:right-0 sm:items-end sm:text-right

            /* Tablet (768px+) */
            md:bottom-[3%] md:right-0 md:text-right md:items-end

            /* Desktop (1024px+) */
            lg:bottom-[0%] lg:right-0
          ">
            <h2 className="text-[17vw] sm:text-[16vw] md:text-[17vw] lg:text-[15vw] font-londrina-sketch opacity-100">GRAPHIC</h2>
            <h2 className="text-[15vw] sm:text-[14vw] md:text-[15vw] lg:text-[13vw] font-mohave -mt-2 md:-mt-3 lg:-mt-4 opacity-100">DESIGNER</h2>
          </div>

        </div>
  
        <div className="container mx-auto px-6 relative z-10">
          <div className="flex flex-col items-center">
            
            {/* 2. TOP CONTENT: Title and Description */}
            <div className="container mx-auto px-6 mb-8 relative z-20 translate-y-[-50%] sm:translate-y-[-90%] md:translate-y-[-10%]">
                <div className="flex flex-col md:flex-row items-center md:items-start justify-between max-w-4xl mx-auto gap-8">
                    
                    {/* LEFT SIDE: About Me */}
                    <div className="flex-shrink-0 translate-y-[40%]">
                    <motion.h2 
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        className="font-bold text-[#DDE2F6] font-avant-bold
                                text-[40px] md:text-[55px] lg:text-[65px] 
                                leading-none tracking-tight whitespace-nowrap"
                    >
                        About Me
                    </motion.h2>
                    </div>

                    {/* RIGHT SIDE: Small Paragraph */}
                    <div className="md:pt-4 lg:pt-6"> 
                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ delay: 0.3, duration: 0.8 }}
                        className="text-[11px] md:text-[14px] lg:text-[16px] text-[#DDE2F6]/80 leading-snug 
                                max-w-[300px] md:max-w-[450px] lg:max-w-[550px] 
                                text-center md:text-left font-avant tracking-tight"
                    >
                       I’m a UI/UX designer focused on creating clean, user-centered experiences that balance functionality 
                       and aesthetics. With a foundation in graphic design, I bring a creative eye to crafting intuitive and 
                       engaging interfaces.
                    </motion.p>
                    </div>

                </div>
            </div>
  
            {/* 3. CENTER AVATAR (sirc.png) */}
            <div className="relative group mt-4 md:mt-8 lg:mt-0"> 
                {/* Glowing light behind the avatar */}
                <div className="absolute inset-0 bg-blue-400 blur-[60px] md:blur-[100px] opacity-20 rounded-full scale-90 md:scale-75 group-hover:scale-100 transition-transform duration-700" />
                
                <motion.img 
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  src="/images/sirc1.png" 
                  alt="Avatar" 
                  className="
                    /* Mobile (<640px) */
                    w-[290px] h-auto object-contain relative z-10
                    translate-y-[-25%]

                    /* Small tablet (640px–767px) */
                    sm:w-[340px] sm:translate-y-[-20%]

                    /* Tablet (768px+) */
                    md:w-[460px] md:translate-y-0

                    /* Desktop (1024px+) */
                    lg:w-[690px] lg:translate-y-0 lg:scale-105

                    /* Styling & Shadows */
                    drop-shadow-[0_20px_30px_rgba(0,0,0,0.4)] 
                    md:drop-shadow-[0_28px_30px_rgba(0,0,0,0.45)] 
                    lg:drop-shadow-[0_35px_35px_rgba(0,0,0,0.5)]" 
                />
            </div>
  
          </div>
        </div>
  
        {/* 4. FLOATING DECORATIVE ELEMENTS */}
        <div className="absolute inset-0 z-0 pointer-events-none opacity-30">
            <motion.img
              src="/images/element9.png"
              className="absolute w-90 md:w-120 lg:w-170 top-[-4%] md:top-[-8%] right-[-20%] md:right-[-10%] lg:right-[-8%] opacity-50"
              transition={{ duration: 20, repeat: Infinity }}
            />
            <motion.img
              src="/images/element7.png"
              className="absolute w-120 md:w-170 lg:w-250 bottom-[-12%] md:bottom-[-18%] lg:bottom-[-30%] left-[-18%] md:left-[-14%] lg:left-[-10%] opacity-40"
              transition={{ duration: 5, repeat: Infinity }}
            />
        </div>
      </section>
    );
  }