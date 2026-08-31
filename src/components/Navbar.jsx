import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Cpu } from 'lucide-react';

const navItems = [
  { name: 'Home', id: 'home' },
  { name: 'About', id: 'about' },
  { name: 'Education', id: 'education' },
  { name: 'Experience', id: 'experience' },
  { name: 'Skills', id: 'skills' },
  { name: 'Projects', id: 'projects' },
  { name: 'Certifications', id: 'certifications' },
  { name: 'Resume', id: 'resume' },
  { name: 'Contact Me', id: 'contact' },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('home');
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      const scrollPosition = window.scrollY + 120;
      for (const item of navItems) {
        const el = document.getElementById(item.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(item.id);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    setIsOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className={`fixed top-0 left-0 w-full z-40 transition-all duration-500 ${
      scrolled 
        ? 'py-3 bg-[#03000a]/80 backdrop-blur-lg border-b border-purple-500/10 shadow-[0_10px_30px_rgba(3,0,10,0.8)]' 
        : 'py-6 bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Brand Logo */}
        <div 
          onClick={() => scrollToSection('home')} 
          className="flex items-center space-x-2 cursor-pointer group"
        >
          <Cpu className="text-purple-400 w-6 h-6 group-hover:rotate-45 transition-transform duration-500" />
          <span className="font-outfit font-extrabold text-xl tracking-wider text-gradient-white">
            GML
          </span>
        </div>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center space-x-1 bg-white/5 border border-white/5 px-2 py-1.5 rounded-full backdrop-blur-sm">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className={`relative px-4 py-1.5 text-xs font-semibold tracking-wide uppercase font-space transition-colors duration-300 rounded-full ${
                activeSection === item.id ? 'text-white' : 'text-purple-200/60 hover:text-white'
              }`}
            >
              {item.name}
              {activeSection === item.id && (
                <motion.div
                  layoutId="activeIndicator"
                  className="absolute inset-0 bg-purple-600/20 border border-purple-500/30 rounded-full -z-10 shadow-[0_0_15px_rgba(168,85,247,0.2)]"
                  transition={{ type: 'spring', stiffness: 350, damping: 25 }}
                />
              )}
            </button>
          ))}
        </div>

        {/* Hamburger */}
        <div className="lg:hidden">
          <button 
            onClick={() => setIsOpen(!isOpen)} 
            className="text-purple-200 hover:text-white p-1 bg-white/5 rounded-md border border-white/10"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-[#05020f]/95 border-b border-purple-500/10 backdrop-blur-xl"
          >
            <div className="px-6 py-4 flex flex-col space-y-2">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`w-full text-left py-2.5 px-4 rounded-lg text-sm font-semibold tracking-wider font-space uppercase transition-all duration-200 ${
                    activeSection === item.id 
                      ? 'bg-purple-600/20 text-white border border-purple-500/40 shadow-[0_0_15px_rgba(168,85,247,0.15)]' 
                      : 'text-purple-200/50 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {item.name}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
