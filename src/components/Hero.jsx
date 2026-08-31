import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Bot, Brain, Code, Database, Terminal, Github, Linkedin, Mail } from 'lucide-react';
import avatar from '../assets/avatar.png';

const words = [
  'Aspiring Software Developer',
  'Generative AI Enthusiast',
  'AI & Agentic AI Learner',
  'Front-End Developer'
];

export default function Hero() {
  const [wordIndex, setWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [speed, setSpeed] = useState(100);

  useEffect(() => {
    let timer;
    const handleType = () => {
      const fullWord = words[wordIndex];
      if (!isDeleting) {
        setCurrentText(fullWord.slice(0, currentText.length + 1));
        setSpeed(100);
        if (currentText === fullWord) {
          // Pause when word is completely typed
          timer = setTimeout(() => setIsDeleting(true), 2000);
          return;
        }
      } else {
        setCurrentText(fullWord.slice(0, currentText.length - 1));
        setSpeed(50);
        if (currentText === '') {
          setIsDeleting(false);
          setWordIndex((prev) => (prev + 1) % words.length);
        }
      }
      timer = setTimeout(handleType, speed);
    };

    timer = setTimeout(handleType, speed);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, wordIndex, speed]);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { type: 'spring', stiffness: 100, damping: 15 } }
  };

  return (
    <section id="home" className="min-h-screen relative flex items-center justify-center pt-24 pb-12 overflow-hidden bg-radial-purple-spots">
      
      {/* Soft Blurred Violet Glow Background Spot */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-purple-600/10 rounded-full blur-[120px] pointer-events-none -z-10" />
      <div className="absolute bottom-10 right-10 w-[300px] h-[300px] bg-indigo-600/10 rounded-full blur-[100px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center w-full z-10">
        
        {/* Hero Text details */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col space-y-6 text-left"
        >
          <motion.div variants={itemVariants} className="inline-flex items-center space-x-2 bg-purple-500/10 border border-purple-500/20 px-3.5 py-1.5 rounded-full w-fit">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-purple-500"></span>
            </span>
            <span className="text-xs font-semibold tracking-wider text-purple-300 uppercase font-space">
              Open to Opportunities
            </span>
          </motion.div>

          <motion.h1 variants={itemVariants} className="font-outfit text-4xl md:text-6xl font-extrabold tracking-tight text-white leading-tight">
            Hi, I'm <br />
            <span className="text-gradient-purple glow-text-purple">
              Gollakoti Maha Laxmi
            </span>
          </motion.h1>

          {/* Typing Container */}
          <motion.div variants={itemVariants} className="h-8 md:h-10 flex items-center">
            <span className="font-space text-lg md:text-2xl text-purple-200/90 font-medium">
              {currentText}
            </span>
            <motion.span 
              animate={{ opacity: [1, 0, 1] }} 
              transition={{ repeat: Infinity, duration: 0.8 }}
              className="ml-1 inline-block w-1 h-6 bg-purple-400"
            />
          </motion.div>

          <motion.p variants={itemVariants} className="text-sm md:text-base text-purple-100/60 max-w-lg leading-relaxed font-sans font-light">
            B.Tech Computer Science Engineering (AI & AGAI - Agentic AI) Student at Aurora Deemed to be University. Designing highly interactive front-ends and exploring next-generation intelligent applications.
          </motion.p>

          {/* Social Links */}
          <motion.div variants={itemVariants} className="flex space-x-4 items-center">
            <a 
              href="https://github.com/mahalaxmi-09" 
              target="_blank" 
              rel="noreferrer"
              className="p-2.5 bg-white/5 border border-white/10 rounded-full hover:bg-purple-600/25 hover:border-purple-500/40 hover:text-white transition-all duration-300 text-purple-200/70 shadow-lg interactive-item"
              aria-label="GitHub Profile"
            >
              <Github size={20} />
            </a>
            <a 
              href="https://linkedin.com/in/maha-laxmi-gollakoti-9a543b374/" 
              target="_blank" 
              rel="noreferrer"
              className="p-2.5 bg-white/5 border border-white/10 rounded-full hover:bg-purple-600/25 hover:border-purple-500/40 hover:text-white transition-all duration-300 text-purple-200/70 shadow-lg interactive-item"
              aria-label="LinkedIn Profile"
            >
              <Linkedin size={20} />
            </a>
            <a 
              href="mailto:mahalaxmigollakoti9@gmail.com" 
              className="p-2.5 bg-white/5 border border-white/10 rounded-full hover:bg-purple-600/25 hover:border-purple-500/40 hover:text-white transition-all duration-300 text-purple-200/70 shadow-lg interactive-item"
              aria-label="Email Me"
            >
              <Mail size={20} />
            </a>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 pt-4">
            <button 
              onClick={() => scrollTo('projects')}
              className="group flex items-center justify-center space-x-2 px-6 py-3.5 bg-purple-600 hover:bg-purple-500 text-white font-space text-sm font-semibold tracking-wider uppercase rounded-xl transition-all duration-300 shadow-[0_0_20px_rgba(168,85,247,0.3)] hover:shadow-[0_0_30px_rgba(168,85,247,0.5)] border border-purple-400/30 interactive-item"
            >
              <span>View Projects</span>
              <ArrowRight size={16} className="group-hover:translate-x-1.5 transition-transform" />
            </button>
            <button 
              onClick={() => scrollTo('contact')}
              className="px-6 py-3.5 bg-white/5 hover:bg-white/10 text-purple-200 hover:text-white font-space text-sm font-semibold tracking-wider uppercase border border-white/15 hover:border-purple-500/40 rounded-xl transition-all duration-300 backdrop-blur-md interactive-item"
            >
              Contact Me
            </button>
          </motion.div>
        </motion.div>

        {/* Hero Illustration Container */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: 'spring', stiffness: 80, damping: 20, delay: 0.4 }}
          className="relative flex justify-center items-center"
        >
          {/* Circular Glow behind the image */}
          <div className="absolute w-[280px] h-[280px] md:w-[365px] md:h-[365px] rounded-full bg-gradient-to-tr from-purple-600/35 to-indigo-600/25 blur-2xl -z-10" />

          {/* Border Frame */}
          <div className="relative w-[280px] h-[280px] md:w-[350px] md:h-[350px] rounded-[2.5rem] p-1.5 bg-gradient-to-tr from-purple-500/30 via-transparent to-indigo-500/30 border border-purple-500/10 shadow-[0_20px_50px_rgba(10,5,24,0.7)]">
            <div className="w-full h-full overflow-hidden rounded-[2.2rem] bg-luxury-purple/20">
              <img 
                src={avatar} 
                alt="Gollakoti Maha Laxmi - AI Developer Illustration" 
                className="w-full h-full object-cover scale-105 hover:scale-110 transition-transform duration-700 ease-out"
                loading="eager"
              />
            </div>
          </div>

          {/* Floating Badges */}
          {/* Top-Left: Agentic AI Bot */}
          <motion.div 
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -top-4 -left-4 md:-left-8 p-3 bg-[#0a0518]/90 border border-purple-500/30 rounded-2xl shadow-[0_0_15px_rgba(168,85,247,0.25)] flex items-center space-x-2"
          >
            <div className="p-1.5 bg-purple-500/20 rounded-lg text-purple-400">
              <Bot size={18} />
            </div>
            <span className="text-xs font-semibold font-space tracking-wide text-white uppercase pr-1">Agentic AI</span>
          </motion.div>

          {/* Top-Right: Generative AI Brain */}
          <motion.div 
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
            className="absolute top-10 -right-4 md:-right-8 p-3 bg-[#0a0518]/90 border border-indigo-500/30 rounded-2xl shadow-[0_0_15px_rgba(99,102,241,0.25)] flex items-center space-x-2"
          >
            <div className="p-1.5 bg-indigo-500/20 rounded-lg text-indigo-400">
              <Brain size={18} />
            </div>
            <span className="text-xs font-semibold font-space tracking-wide text-white uppercase pr-1">Gen AI</span>
          </motion.div>

          {/* Bottom-Left: Python Terminal */}
          <motion.div 
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 0.2 }}
            className="absolute bottom-12 -left-6 md:-left-10 p-3 bg-[#0a0518]/90 border border-green-500/20 rounded-2xl shadow-[0_0_15px_rgba(34,197,94,0.15)] flex items-center space-x-2"
          >
            <div className="p-1.5 bg-green-500/15 rounded-lg text-green-400">
              <Terminal size={18} />
            </div>
            <span className="text-xs font-semibold font-space tracking-wide text-white uppercase pr-1">Python</span>
          </motion.div>

          {/* Bottom-Right: React Code */}
          <motion.div 
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut', delay: 0.7 }}
            className="absolute -bottom-2 -right-4 p-3 bg-[#0a0518]/90 border border-blue-500/20 rounded-2xl shadow-[0_0_15px_rgba(59,130,246,0.15)] flex items-center space-x-2"
          >
            <div className="p-1.5 bg-blue-500/15 rounded-lg text-blue-400">
              <Code size={18} />
            </div>
            <span className="text-xs font-semibold font-space tracking-wide text-white uppercase pr-1">React JS</span>
          </motion.div>
          
        </motion.div>
      </div>
    </section>
  );
}
