import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Award, BookOpen, CheckSquare, Sparkles } from 'lucide-react';

function Counter({ endValue, suffix = "" }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const end = parseInt(endValue, 10);
    if (isNaN(end)) {
      setCount(endValue);
      return;
    }

    const duration = 1.5; // seconds
    const stepTime = Math.max(Math.floor((duration * 1000) / end), 15);
    
    const timer = setInterval(() => {
      start += 1;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [isInView, endValue]);

  return (
    <span ref={ref} className="font-space font-bold text-3xl md:text-4xl text-white">
      {count}{suffix}
    </span>
  );
}

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1, 
      transition: { staggerChildren: 0.2 } 
    }
  };

  const itemVariants = {
    hidden: { y: 40, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { type: 'spring', stiffness: 100, damping: 15 } }
  };

  const stats = [
    { label: 'Academic Projects', val: '7', suffix: '+', icon: <CheckSquare className="text-purple-400 w-5 h-5" /> },
    { label: 'Certifications', val: '6', suffix: '', icon: <Award className="text-indigo-400 w-5 h-5" /> },
    { label: 'Technical Skills', val: '13', suffix: '', icon: <Sparkles className="text-pink-400 w-5 h-5" /> },
    { label: 'B.Tech Study Year', val: '2', suffix: 'nd Yr', icon: <BookOpen className="text-blue-400 w-5 h-5" /> },
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden bg-[#03000a]/50">
      
      {/* Background soft glowing orb */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[350px] h-[350px] bg-purple-900/10 rounded-full blur-[100px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
        >
          {/* Header Title & Intro Details */}
          <div className="lg:col-span-7 flex flex-col space-y-6 text-left">
            <motion.div variants={itemVariants} className="flex items-center space-x-2">
              <span className="h-px w-8 bg-purple-500" />
              <span className="text-xs font-bold tracking-widest uppercase font-space text-purple-400">
                A Closer Look
              </span>
            </motion.div>

            <motion.h2 variants={itemVariants} className="font-outfit text-3xl md:text-5xl font-extrabold text-white">
              About <span className="text-gradient-purple glow-text-purple">Me</span>
            </motion.h2>

            <motion.p variants={itemVariants} className="text-base text-purple-200/70 font-light leading-relaxed font-sans">
              I am a passionate B.Tech Computer Science Engineering (AI & AGAI - Agentic AI) student at Aurora Deemed to be University. I enjoy building innovative software solutions and exploring emerging technologies in Artificial Intelligence, Generative AI, and Web Development.
            </motion.p>
            
            <motion.p variants={itemVariants} className="text-base text-purple-200/70 font-light leading-relaxed font-sans">
              My goal is to create impactful digital experiences through creativity, problem-solving, and continuous learning. I love breaking down complex architectural problems and coding smooth, pixel-perfect frontend experiences with rich animations.
            </motion.p>
          </div>

          {/* Stats Grid */}
          <div className="lg:col-span-5 w-full">
            <motion.div 
              variants={itemVariants}
              className="grid grid-cols-2 gap-4 md:gap-6"
            >
              {stats.map((stat, i) => (
                <div 
                  key={i} 
                  className="glass-card glass-card-hover p-6 rounded-2xl flex flex-col items-start text-left space-y-4 hover:shadow-[0_0_20px_rgba(168,85,247,0.15)] transition-all duration-300 relative group overflow-hidden"
                >
                  {/* Glowing background gradient border */}
                  <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-purple-500/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  <div className="p-3 bg-purple-500/10 rounded-xl border border-purple-500/20 group-hover:scale-110 transition-transform duration-300">
                    {stat.icon}
                  </div>
                  <div>
                    <Counter endValue={stat.val} suffix={stat.suffix} />
                    <p className="text-xs font-semibold uppercase tracking-wider font-space text-purple-300/60 mt-1">
                      {stat.label}
                    </p>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
