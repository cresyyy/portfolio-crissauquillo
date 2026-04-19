import { motion } from 'framer-motion';
export default function About() {
    return (
      <section id="about" className="bg-gradient-to-b from-[#123498] to-[#061132] min-h-screen flex items-center pt-1 pb-20 md:py-20 relative overflow-hidden text-white">
        
        {/* 1. BACKGROUND LARGE TEXT (The "Designer" labels) */}
        <div className="absolute inset-0 z-0 flex flex-col justify-between pointer-events-none select-none text-[#DDE2F6] leading-none">

          {/* TOP LEFT (UI/UX DESIGNER) */}
          <div className="
            /* Mobile: */
            translate-x-[-20%] translate-y-[345%] flex flex-col items-center
            /* Desktop:*/
            md:-translate-x-5 md:translate-y-60 md:items-start
          ">
            <h2 className="text-[20vw] md:text-[13vw] font-koh-santep opacity-100 md:opacity-100">UI/UX</h2>
            <h2 className="text-[18vw] md:text-[12vw] font-Koulen -mt-2 md:-mt-4 opacity- md:opacity-100">DESIGNER</h2>
          </div>

          {/* BOTTOM RIGHT (GRAPHIC DESIGNER) */}
          <div className="
            /* Mobile: */
            self-center translate-x-[25%] -translate-y-0 flex flex-col items-center
            /* Desktop: */
            md:self-end md:translate-x-10 md:-translate-y-20 md:text-right md:items-end
          ">
            <h2 className="text-[20vw] md:text-[12vw] font-londrina-sketch opacity-100 md:opacity-100">GRAPHIC</h2>
            <h2 className="text-[18vw] md:text-[13vw] font-mohave -mt-2 md:-mt-4 opacity-100 md:opacity-100">DESIGNER</h2>
          </div>

        </div>
  
        <div className="container mx-auto px-6 relative z-10">
          <div className="flex flex-col items-center">
            
            {/* 2. TOP CONTENT: Title and Description */}
            <div className="container mx-auto px-6 mb-8 relative z-20 translate-y-[-23%] md:translate-y-[-10%]">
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
                        className="text-[11px] md:text-[14px] lg:text-[16px] text-[#DDE2F6]/80 leading-relaxed 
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
              <div className="relative group mt-10 md:mt-0"> 
                  {/* Glowing light behind the avatar */}
                  <div className="absolute inset-0 bg-blue-400 blur-[60px] md:blur-[100px] opacity-20 rounded-full scale-90 md:scale-75 group-hover:scale-100 transition-transform duration-700" />
                  
                  <motion.img 
                    initial={{ y: 20, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    src="/images/sirc1.png" 
                    alt="Avatar" 
                    className="
                      /* (Mobile) */
                      w-[290px] h-auto object-contain relative z-10  
                      top-[10%] right-[2%] scale-110 translate-y-[-25%]

                      /* (Desktop) */
                      md:w-[690px] md:top-[-10%] md:right-[0%] md:scale-105 md:translate-y-[0%]

                      /* 3. Styling & Shadows */
                      drop-shadow-[0_20px_30px_rgba(0,0,0,0.4)] 
                      md:drop-shadow-[0_35px_35px_rgba(0,0,0,0.5)]" 
                  />
              </div>
  
          </div>
        </div>
  
        {/* 4. FLOATING DECORATIVE ELEMENTS */}
        <div className="absolute inset-0 z-0 pointer-events-none opacity-30">
            <motion.img
              src="/images/element9.png"
              className="absolute w-170 top-[-10%] right-[-8%] opacity-50"
              transition={{ duration: 20, repeat: Infinity }}
            />
            <motion.img
              src="/images/element7.png"
              className="absolute w-250 bottom-[-30%] left-[-10%] opacity-40"
              transition={{ duration: 5, repeat: Infinity }}
            />
        </div>
      </section>
    );
  }