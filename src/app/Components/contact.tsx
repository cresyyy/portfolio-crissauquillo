"use client";

import React, { useRef, useEffect } from "react";
import { useForm, ValidationError } from '@formspree/react';
import { createPortal } from "react-dom";
import { motion } from "framer-motion";

export default function Contact() {
  const formRef = useRef<HTMLFormElement>(null);
  
  const [state, handleSubmit, reset] = useForm('mqalqgnq');
  const showPopup = state.succeeded;

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    await handleSubmit(e);
  };

  useEffect(() => {
    if (state.succeeded) {
      formRef.current?.reset();
    }
  }, [state.succeeded]);

  const handleClosePopup = () => {
    reset();
  };

  return (
    <section id="contact" className="relative overflow-hidden py-16 md:py-30">
      
      {/* BACKGROUND */}
      <img alt="" src="/images/element4 2.png" className="absolute top-10 left-[-5%] md:top-20 md:left-8 lg:top-25 lg:left-20 w-70 md:w-100 lg:w-150 h-auto -translate-x-1/2 -translate-y-1/2 blur-[6px]" />
      <img alt="" src="/images/element9.png" className="absolute top-40 right-[-60] md:top-[-2%] md:right-[-6%] lg:top-[-8%] lg:right-0 w-[360px] md:w-[460px] lg:w-[650px] h-auto translate-x-1/3 blur-[6px]" />
      <img alt="" src="/images/element4.png" className="absolute bottom-[-14%] right-[-40%] md:bottom-[-10%] md:right-[-16%] lg:bottom-[-8%] lg:right-[-5%] w-70 md:w-80 lg:w-100 h-auto blur-[8px] rotate-[97deg]" />
      <img alt="" src="/images/element7.png" className="absolute bottom-75 left-0 md:bottom-[-2%] md:left-[-8%] lg:bottom-0 lg:left-0 w-[340px] md:w-[520px] lg:w-[700px] h-auto -translate-x-1/4 translate-y-1/4 opacity-30 blur-[6px]" />

      {/* CONTENT */}
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        
        {/* HEADER */}
<div className="mb-10 md:mb-16 text-center">

  <motion.h2
    initial={{ opacity: 0, y: -20 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6 }}
    viewport={{ once: true }}
    className="text-4xl md:text-6xl font-bold mb-3 md:mb-4 font-avant-bold text-[#0A2373]"
  >
    Get in Touch!
  </motion.h2>

  <motion.p
    initial={{ opacity: 0 }}
    whileInView={{ opacity: 1 }}
    transition={{ delay: 0.2, duration: 0.6 }}
    viewport={{ once: true }}
    className="text-[11px] md:text-[14px] lg:text-[16px] text-[#0A2373] max-w-5xl mx-auto mb-6 md:mb-10 font-avant px-4 md:px-0"
  >
    Interested in working together or have a project in mind? Feel free to reach out. I’m always open to new opportunities, collaborations, 
    and conversations about design, development, or creative ideas.
  </motion.p>

  {/* SOCIALS */}
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.3, duration: 0.6 }}
    viewport={{ once: true }}
    className="flex justify-center"
  >
    <div className="flex gap-2 md:gap-3 overflow-x-auto px-2 scroll-smooth">
      <SocialPill href="https://www.linkedin.com/in/cris-sauquillo/" iconPath="/images/icons/linkedin-icon.png" label="LinkedIn" />
      <SocialPill href="https://www.instagram.com/crissauquillo_/?hl=en" iconPath="/images/icons/instagram-icon.png" label="Instagram" />
      <SocialPill href="https://www.facebook.com/cressauquillo" iconPath="/images/icons/facebook-icon.png" label="Facebook" />
    </div>
  </motion.div>

</div>
        
        {/* MAIN */}
        <div className="flex flex-col lg:flex-row gap-10 md:gap-12 lg:gap-15 items-center lg:items-start">

          {/* FUNKO */}
          <div className="lg:w-[45%] flex justify-center items-center w-full translate-y-0 md:translate-y-[2%] lg:translate-y-[5%] translate-x-0 md:translate-x-0 lg:translate-x-[-15%] mb-6 md:mb-0">
            <img 
              src="/images/sirc1.png" 
              alt="Avatar" 
              className="w-[100%] md:w-[80%] lg:w-[90%] max-w-[320px] md:max-w-[460px] lg:max-w-none scale-100 md:scale-100 lg:scale-120 object-contain transition-transform duration-500"
            />
          </div>

          {/* FORM */}
          <div className="lg:w-[45%] w-full">
            <form ref={formRef} onSubmit={onSubmit} className="flex flex-col gap-6 mb-20">
              
              <div className="flex flex-col gap-2">
                <label htmlFor="name" className="text-[#0A2373] font-bold ml-1">Name</label>
                <input type="text" id="name" name="name" required
                  className="w-full p-3 rounded-lg border border-[#0A2373] outline-none focus:ring-2 focus:ring-[#0A2373]/20 bg-white shadow-inner" />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="email" className="text-[#0A2373] font-bold ml-1">Email Address</label>
                <input type="email" id="email" name="email" required
                  className="w-full p-3 rounded-lg border border-[#0A2373] outline-none focus:ring-2 focus:ring-[#0A2373]/20 bg-white shadow-inner" />
                <ValidationError prefix="Email" field="email" errors={state.errors} />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="subject" className="text-[#0A2373] font-bold ml-1">Subject</label>
                <input type="text" id="subject" name="subject" required
                  className="w-full p-3 rounded-lg border border-[#0A2373] outline-none focus:ring-2 focus:ring-[#0A2373]/20 bg-white shadow-inner" />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="text-[#0A2373] font-bold ml-1">Your Message</label>
                <textarea id="message" name="message" rows={6} required
                  className="w-full p-3 rounded-lg border border-[#0A2373] outline-none focus:ring-2 focus:ring-[#0A2373]/20 bg-white resize-none shadow-inner"></textarea>
                <ValidationError prefix="Message" field="message" errors={state.errors} />
              </div>

              <button 
                type="submit" 
                disabled={state.submitting}
                className="w-full bg-[#0A2373] text-white py-4 rounded-full font-bold text-lg hover:bg-[#123498] transition-all shadow-md mt-4 disabled:opacity-50"
              >
                {state.submitting ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* POPUP */}
      {showPopup &&
        createPortal(
          <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-[9999] px-6">
            <div className="bg-white p-8 rounded-3xl shadow-2xl text-center max-w-sm mx-auto border border-[#0A2373]/10">
              <h2 className="text-3xl font-bold text-[#0A2373] mb-2">
                Thanks for reaching out! 
              </h2>

              <p className="text-gray-600 mb-6 font-avant">
                I&apos;ll get back to you as soon as possible.
              </p>

              <button
                onClick={handleClosePopup}
                className="w-full py-3 rounded-full bg-[#123498] text-white font-bold hover:bg-[#204CCD] transition-all shadow-md"
              >
                Close
              </button>
            </div>
          </div>,
          document.body
        )
      }
    </section>
  );
}

function SocialPill({ href, iconPath, label }: { href: string; iconPath: string; label: string }) {
  return (
    <a 
      href={href} 
      target="_blank" 
      rel="noopener noreferrer"
      className="flex items-center text-[13px] md:text-[15px] gap-2 md:gap-3 px-2 py-1 md:px-4 md:py-2 font-avant rounded-full border border-[#0A2373] bg-[#0A2373] text-white hover:bg-white hover:text-[#0A2373] transition-all duration-300 group min-w-max whitespace-nowrap justify-center shadow-sm"
    >
      <div className="w-3 h-3 md:w-5 md:h-5 flex items-center justify-center">
        <img 
          src={iconPath} 
          alt={label} 
          className="w-full h-full object-contain transition-all duration-300 brightness-0 invert group-hover:brightness-100 group-hover:invert-0" 
        />
      </div>
      <span className="font-bold">{label}</span>
    </a>
  );
}
