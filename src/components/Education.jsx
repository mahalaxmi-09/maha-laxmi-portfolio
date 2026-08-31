import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Calendar, MapPin, Award } from 'lucide-react';

export default function Education() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { x: -30, opacity: 0 },
    visible: { 
      x: 0, 
      opacity: 1, 
      transition: { type: 'spring', stiffness: 100, damping: 15 } 
    }
  };

  return (
    <section id="education" className="py-24 relative overflow-hidden bg-[#03000a]/30">
      
      {/* Background Soft Purple Spot */}
      <div className="absolute top-1/3 left-10 w-[300px] h-[300px] bg-purple-600/5 rounded-full blur-[80px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="flex flex-col space-y-12 text-left"
        >
          {/* Section Header */}
          <div className="flex flex-col space-y-4">
            <div className="flex items-center space-x-2">
              <span className="h-px w-8 bg-purple-500" />
              <span className="text-xs font-bold tracking-widest uppercase font-space text-purple-400">
                Academic Journey
              </span>
            </div>
            <h2 className="font-outfit text-3xl md:text-5xl font-extrabold text-white">
              My <span className="text-gradient-purple glow-text-purple">Education</span>
            </h2>
          </div>

          {/* Timeline Wrapper */}
          <div className="relative border-l-2 border-purple-500/20 ml-4 md:ml-8 pl-8 md:pl-12 space-y-12 py-4">
            
            {/* Timeline Node Indicator */}
            <div className="absolute -left-[17px] top-4 w-8 h-8 rounded-full bg-[#0a0518] border-2 border-purple-500 flex items-center justify-center shadow-[0_0_15px_#a855f7]">
              <GraduationCap className="text-purple-400 w-4 h-4" />
            </div>

            {/* Content Card */}
            <motion.div 
              variants={itemVariants}
              className="glass-card glass-card-hover p-8 md:p-10 rounded-3xl relative overflow-hidden group max-w-4xl"
            >
              {/* Glowing Corner Accents */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/5 rounded-full blur-2xl pointer-events-none group-hover:bg-purple-500/10 transition-colors" />

              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                <div>
                  <h3 className="font-outfit text-xl md:text-2xl font-bold text-white group-hover:text-purple-300 transition-colors duration-300">
                    B.Tech Computer Science Engineering (AI & AGAI)
                  </h3>
                  <p className="text-purple-400 font-space text-sm font-medium mt-1">
                    Aurora Deemed to be University X NIAT
                  </p>
                </div>
                
                {/* Year Badge */}
                <div className="flex items-center space-x-2 bg-purple-500/10 border border-purple-500/20 px-4 py-1.5 rounded-full w-fit">
                  <Calendar className="text-purple-400 w-4 h-4" />
                  <span className="text-xs font-semibold tracking-wider text-purple-300 uppercase font-space">
                    Second Year (2025 - Present)
                  </span>
                </div>
              </div>

              {/* Description & Curriculum details */}
              <div className="space-y-4 text-purple-200/75 text-sm md:text-base font-light font-sans">
                <p>
                  Specializing in Artificial Intelligence (AI) and Agentic AI (AGAI - Advanced Agentic Artificial Intelligence). Learning how to build autonomous intelligent systems, write prompts for Large Language Models (LLMs), build agent workflows, and implement software development standards.
                </p>

                <div className="pt-4 border-t border-white/5 grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-start space-x-3">
                    <MapPin className="text-purple-400 w-5 h-5 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-purple-300 font-space">Location</h4>
                      <p className="text-xs font-light text-purple-100/50 mt-0.5">Hyderabad, Telangana, India</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <Award className="text-purple-400 w-5 h-5 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-purple-300 font-space">Program Highlights</h4>
                      <p className="text-xs font-light text-purple-100/50 mt-0.5">Autonomous AI Workflows, LLM fine-tuning concepts, and Modern Web architectures</p>
                    </div>
                  </div>
                </div>
              </div>

            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
