import React from 'react';
import { ChevronUp, Github, Linkedin, Mail } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-purple-500/10 bg-[#020008] py-12 relative overflow-hidden">
      
      {/* Decorative Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[300px] h-[100px] bg-purple-600/5 rounded-full blur-[60px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Left Section: Copy text */}
        <p className="text-xs md:text-sm text-purple-200/40 font-light font-sans order-2 md:order-1 text-center md:text-left">
          Designed and Developed by <span className="text-purple-300 font-medium">Gollakoti Maha Laxmi</span> © 2026
        </p>

        {/* Center Section: Social Icons */}
        <div className="flex space-x-6 items-center order-1 md:order-2">
          <a 
            href="https://github.com/mahalaxmi-09" 
            target="_blank" 
            rel="noreferrer" 
            className="text-purple-200/40 hover:text-white transition-colors duration-300 interactive-item"
            aria-label="GitHub"
          >
            <Github size={16} />
          </a>
          <a 
            href="https://linkedin.com/in/maha-laxmi-gollakoti-9a543b374/" 
            target="_blank" 
            rel="noreferrer" 
            className="text-purple-200/40 hover:text-white transition-colors duration-300 interactive-item"
            aria-label="LinkedIn"
          >
            <Linkedin size={16} />
          </a>
          <a 
            href="mailto:mahalaxmigollakoti9@gmail.com" 
            className="text-purple-200/40 hover:text-white transition-colors duration-300 interactive-item"
            aria-label="Email"
          >
            <Mail size={16} />
          </a>
        </div>

        {/* Right Section: Scroll to Top */}
        <div className="order-3">
          <button 
            onClick={scrollToTop}
            className="p-3 bg-white/5 border border-white/10 text-purple-200 hover:text-white rounded-xl hover:bg-purple-600/25 hover:border-purple-500/40 transition-all duration-300 shadow-md group interactive-item"
            aria-label="Scroll to top"
          >
            <ChevronUp size={16} className="group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>

      </div>
    </footer>
  );
}
