import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, ShieldCheck, Database, FileCode, Code, Cpu } from 'lucide-react';
import certImage from '../assets/internshala_certificate.png';

const certs = [
  { name: 'JavaScript for Beginners', icon: <Code className="text-yellow-400 w-5 h-5" /> },
  { name: 'Fundamentals of Database: What is SQL?', icon: <Database className="text-blue-400 w-5 h-5" /> },
  { name: 'Cyber Security Awareness', icon: <ShieldCheck className="text-emerald-400 w-5 h-5" /> },
  { name: 'React JS', icon: <FileCode className="text-cyan-400 w-5 h-5" /> },
  { name: 'CSS', icon: <Award className="text-pink-400 w-5 h-5" /> },
  { name: 'AI', icon: <Cpu className="text-purple-400 w-5 h-5" /> },
];

export default function Certifications() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1, 
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1, 
      transition: { type: 'spring', stiffness: 100, damping: 15 } 
    }
  };

  return (
    <section id="certifications" className="py-24 relative overflow-hidden bg-[#03000a]/50">
      
      {/* Background Soft Glow */}
      <div className="absolute top-10 left-1/4 w-[280px] h-[280px] bg-purple-900/5 rounded-full blur-[80px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col space-y-12">
          
          {/* Section Header */}
          <div className="flex flex-col space-y-4 text-left">
            <div className="flex items-center space-x-2">
              <span className="h-px w-8 bg-purple-500" />
              <span className="text-xs font-bold tracking-widest uppercase font-space text-purple-400">
                Credentials
              </span>
            </div>
            <h2 className="font-outfit text-3xl md:text-5xl font-extrabold text-white">
              My <span className="text-gradient-purple glow-text-purple">Certifications</span>
            </h2>
          </div>

          {/* Grid Layout: Featured Certificate Left, Other badges Right */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Featured Certificate Card (Left Column) */}
            <div className="lg:col-span-5 w-full">
              <motion.div
                variants={itemVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="glass-card p-6 rounded-3xl border border-purple-500/15 relative group overflow-hidden flex flex-col justify-between"
              >
                {/* Micro glow effect */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/5 rounded-full blur-2xl pointer-events-none group-hover:bg-purple-500/10 transition-colors" />
                
                {/* Image Preview Container */}
                <div className="relative overflow-hidden rounded-2xl border border-purple-500/10 mb-4 bg-black/40 aspect-[4/3] flex items-center justify-center">
                  <img 
                    src={certImage} 
                    alt="Certificate of Internship Preview" 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-all duration-300">
                    <button 
                      onClick={() => setIsModalOpen(true)}
                      className="px-4 py-2 bg-purple-600 hover:bg-purple-500 text-white font-space text-xs font-bold uppercase rounded-lg shadow-lg hover:shadow-purple-500/30 transition-all transform translate-y-2 group-hover:translate-y-0"
                    >
                      Quick View
                    </button>
                  </div>
                </div>

                {/* Details */}
                <div className="space-y-2 text-left">
                  <div className="inline-flex items-center space-x-1.5 bg-purple-500/10 border border-purple-500/20 px-2.5 py-1 rounded-md text-[10px] font-bold tracking-wider text-purple-300 uppercase font-space">
                    Featured Credential
                  </div>
                  <h3 className="font-outfit font-extrabold text-base md:text-lg text-white group-hover:text-purple-300 transition-colors">
                    AI Web Development Internship — InAmigos Foundation
                  </h3>
                  <div className="flex flex-col space-y-1 text-xs text-purple-200/50 font-light font-sans mt-2">
                    <span>Organization: <strong className="text-purple-300 font-semibold">InAmigos Foundation</strong></span>
                    <span>Duration: <strong className="text-purple-300 font-semibold">09 June 2026 – 23 June 2026</strong></span>
                    <span>Issue Date: <strong className="text-purple-300 font-semibold">07/07/2026</strong></span>
                  </div>
                </div>

                {/* View Button */}
                <button 
                  onClick={() => setIsModalOpen(true)}
                  className="mt-6 w-full py-3 bg-white/5 hover:bg-purple-600/25 border border-white/10 hover:border-purple-500/40 text-purple-200 hover:text-white font-space text-xs font-bold uppercase rounded-xl transition-all duration-300"
                >
                  View Certificate
                </button>
              </motion.div>
            </div>

            {/* Badges Grid (Right Column) */}
            <div className="lg:col-span-7 w-full">
              <motion.div 
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full"
              >
                {certs.map((cert, index) => (
                  <motion.div
                    key={index}
                    variants={itemVariants}
                    className="glass-card glass-card-hover p-5 rounded-2xl flex items-center space-x-4 border border-purple-500/10 relative group overflow-hidden"
                  >
                    {/* Micro glow effect inside the badge */}
                    <div className="absolute top-0 right-0 w-24 h-24 bg-purple-500/5 rounded-full blur-xl pointer-events-none group-hover:bg-purple-500/10 transition-colors" />
                    
                    {/* Badge Left Icon */}
                    <div className="p-3 bg-white/5 border border-white/10 rounded-xl group-hover:scale-110 transition-transform duration-300 shadow-sm shrink-0">
                      {cert.icon}
                    </div>

                    {/* Badge Label details */}
                    <div className="text-left min-w-0">
                      <h3 className="font-outfit font-bold text-sm text-white group-hover:text-purple-300 transition-colors duration-300 truncate">
                        {cert.name}
                      </h3>
                      <span className="text-[9px] font-space tracking-widest uppercase text-purple-400/60 font-semibold">
                        Verified Credential
                      </span>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>

          </div>

        </div>
      </div>

      {/* Modal Popup Viewer */}
      {isModalOpen && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md transition-opacity duration-300" 
          onClick={() => setIsModalOpen(false)}
        >
          <div 
            className="relative max-w-4xl max-h-[90vh] bg-zinc-950 border border-purple-500/20 rounded-2xl overflow-hidden shadow-2xl flex flex-col"
            onClick={e => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex justify-between items-center px-6 py-4 bg-zinc-900/50 border-b border-white/5">
              <div className="text-left">
                <h4 className="font-outfit font-extrabold text-white text-base">Certificate of Internship</h4>
                <p className="text-xs text-purple-400 font-space">AI Web Development Internship — InAmigos Foundation</p>
              </div>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="text-purple-300 hover:text-white bg-white/10 hover:bg-white/20 p-2 rounded-full transition-colors"
                aria-label="Close modal"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            
            {/* Modal Body */}
            <div className="p-4 flex items-center justify-center bg-black/40 overflow-y-auto">
              <img 
                src={certImage} 
                alt="AI Web Development Certificate of Internship" 
                className="w-full h-auto max-h-[65vh] object-contain rounded-lg"
              />
            </div>
            
            {/* Modal Footer */}
            <div className="px-6 py-4 bg-zinc-900/50 border-t border-white/5 text-center text-xs text-purple-200/50 font-sans">
              InAmigos Foundation • Duration: 09 June 2026 – 23 June 2026 • Issue Date: 07/07/2026
            </div>
          </div>
        </div>
      )}

    </section>
  );
}
