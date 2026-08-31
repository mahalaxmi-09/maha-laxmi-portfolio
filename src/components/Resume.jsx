import React from 'react';
import { motion } from 'framer-motion';
import { FileText, Download, Briefcase, Award, GraduationCap, Phone } from 'lucide-react';
import resumePdf from '../assets/resume.pdf';

export default function Resume() {
  const resumeDetails = {
    education: "B.Tech CSE (AI & AGAI) - Aurora Deemed to be University",
    intermediate: "Intermediate: 982 / 1000 (VKDVS Raju Junior College)",
    ssc: "SSC: GPA 9.7 / 10 (ZPSS High School)",
    skills: ["Python", "JavaScript", "React JS", "Tailwind CSS", "Generative AI", "Agentic AI", "SQL", "DBMS", "OOPS"],
    projectsCount: 6,
    certificationsCount: 2
  };

  return (
    <section id="resume" className="py-24 relative overflow-hidden bg-[#03000a]/30">
      
      {/* Background Glow */}
      <div className="absolute top-1/2 right-10 -translate-y-1/2 w-[350px] h-[350px] bg-purple-600/5 rounded-full blur-[120px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col space-y-12">
          
          {/* Section Header */}
          <div className="flex flex-col space-y-4 text-left">
            <div className="flex items-center space-x-2">
              <span className="h-px w-8 bg-purple-500" />
              <span className="text-xs font-bold tracking-widest uppercase font-space text-purple-400">
                Career Document
              </span>
            </div>
            <h2 className="font-outfit text-3xl md:text-5xl font-extrabold text-white">
              My <span className="text-gradient-purple glow-text-purple">Resume</span>
            </h2>
          </div>

          {/* Resume Preview Card */}
          <div className="max-w-4xl mx-auto w-full">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ type: 'spring', stiffness: 80, damping: 15 }}
              className="glass-card p-8 md:p-12 rounded-[2.5rem] border border-purple-500/10 relative overflow-hidden group shadow-[0_30px_60px_-15px_rgba(10,5,24,0.8)]"
            >
              {/* Decorative Glow */}
              <div className="absolute -top-12 -left-12 w-48 h-48 bg-purple-500/10 rounded-full blur-3xl group-hover:bg-purple-500/15 transition-all duration-500" />
              
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center relative z-10">
                
                {/* Visual Preview Left Section */}
                <div className="md:col-span-8 flex flex-col space-y-6 text-left">
                  <div className="flex items-center space-x-3 text-purple-400">
                    <FileText size={24} />
                    <span className="font-space font-semibold uppercase tracking-wider text-sm">Resume Profile</span>
                  </div>

                  <h3 className="font-outfit font-extrabold text-2xl md:text-3xl text-white">
                    Gollakoti Maha Laxmi
                  </h3>
                  
                  <p className="text-purple-200/50 text-xs md:text-sm font-space uppercase tracking-widest font-semibold">
                    B.Tech CSE (AI & AGAI) Student
                  </p>

                  <div className="h-px bg-white/5 w-full my-2" />

                  {/* Summary Details */}
                  <div className="space-y-4 font-sans text-sm md:text-base text-purple-200/70 font-light">
                    <div className="flex items-center space-x-3">
                      <GraduationCap className="text-purple-400 w-5 h-5 shrink-0" />
                      <div>
                        <p>{resumeDetails.education}</p>
                        <p className="text-xs text-purple-300/50 mt-1">{resumeDetails.intermediate}</p>
                        <p className="text-xs text-purple-300/50">{resumeDetails.ssc}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Briefcase className="text-purple-400 w-5 h-5 shrink-0" />
                      <span>{resumeDetails.projectsCount} Academic Projects (Canteen, Blood Bank, Interior Design Systems)</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Award className="text-purple-400 w-5 h-5 shrink-0" />
                      <span>{resumeDetails.certificationsCount} Core Certifications (JavaScript & Database Fundamentals)</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Phone className="text-purple-400 w-5 h-5 shrink-0" />
                      <span>Contact Mobile: +91 8555858079</span>
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-4">
                    {resumeDetails.skills.map((skill) => (
                      <span key={skill} className="text-[10px] font-bold font-space uppercase tracking-wider text-purple-300 bg-purple-500/15 border border-purple-500/10 px-2.5 py-1 rounded-md">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Download Button Right Section */}
                <div className="md:col-span-4 flex flex-col items-center justify-center p-6 bg-purple-950/20 border border-purple-500/10 rounded-3xl">
                  <p className="text-purple-200/50 text-xs font-space font-semibold uppercase tracking-wider mb-6 text-center">
                    Ready to Recruit?
                  </p>

                  <a 
                    href="https://drive.google.com/file/d/1zstsTLGYsRLWaLuZfnoaIr-Un9MYWEQk/view?usp=sharing" 
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center space-x-2 px-6 py-4 bg-purple-600 hover:bg-purple-500 text-white font-space text-sm font-semibold tracking-wider uppercase rounded-xl transition-all duration-300 shadow-[0_0_20px_rgba(168,85,247,0.3)] hover:shadow-[0_0_35px_rgba(168,85,247,0.6)] border border-purple-400/30 w-full justify-center interactive-item"
                  >
                    <Download size={18} />
                    <span>Download Resume</span>
                  </a>
                </div>

              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
