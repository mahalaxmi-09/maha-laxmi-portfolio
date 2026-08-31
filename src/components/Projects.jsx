import React, { useState } from 'react';
import { motion, useSpring } from 'framer-motion';
import { Bot, Home, Coffee, Ticket, Activity, TrendingUp, Sparkles, Github, ExternalLink, BarChart2, FileText, Code, CreditCard } from 'lucide-react';

const projects = [
  {
    title: "AI Project Closure Report Generator",
    desc: "A futuristic AI-powered application designed to compile project metrics and automatically draft closure reports, minimizing manual post-project documentation.",
    tech: ["HTML", "CSS", "JavaScript"],
    icon: <Bot className="text-purple-400 w-6 h-6" />,
    color: "from-purple-500/20 to-indigo-500/10",
    glowColor: "rgba(168, 85, 247, 0.4)"
  },
  {
    title: "Home Interior Design Website",
    desc: "A visually rich landing platform showcasing modern and luxury interior spaces, equipped with dynamic layout filters and clean typography.",
    tech: ["HTML", "CSS", "Tailwind CSS"],
    icon: <Home className="text-pink-400 w-6 h-6" />,
    color: "from-pink-500/20 to-rose-500/10",
    glowColor: "rgba(244, 63, 94, 0.4)"
  },
  {
    title: "Canteen Management System",
    desc: "An interactive full frontend web app designed to let college students order items, preview queue statuses, and customize dining lists.",
    tech: ["React JS", "JavaScript", "HTML", "CSS"],
    icon: <Coffee className="text-amber-400 w-6 h-6" />,
    color: "from-amber-500/20 to-orange-500/10",
    glowColor: "rgba(245, 158, 11, 0.4)"
  },
  {
    title: "Ticket Reservation System",
    desc: "A backend script enabling automated seat selection, ticket verification, and pricing summaries using data structures and object-oriented principles.",
    tech: ["Python"],
    icon: <Ticket className="text-teal-400 w-6 h-6" />,
    color: "from-teal-500/20 to-emerald-500/10",
    glowColor: "rgba(20, 184, 166, 0.4)"
  },
  {
    title: "Blood Banking Management System",
    desc: "A relational database schema providing real-time queries for blood type reserves, donor histories, and emergency distribution channels.",
    tech: ["SQL", "DBMS"],
    icon: <Activity className="text-red-400 w-6 h-6" />,
    color: "from-red-500/20 to-orange-500/10",
    glowColor: "rgba(239, 68, 68, 0.4)"
  },
  {
    title: "Student Performance Management System",
    desc: "An object-oriented desktop application modeling student enrollments, exam progress, GPA, and course recommendations.",
    tech: ["OOPS", "Python"],
    icon: <TrendingUp className="text-blue-400 w-6 h-6" />,
    color: "from-blue-500/20 to-cyan-500/10",
    glowColor: "rgba(59, 130, 246, 0.4)"
  },
  {
    title: "AI-PRO",
    desc: "A high-performance AI portal showcasing automated prompt templates, agent flows, and web integrations.",
    tech: ["HTML", "CSS", "JavaScript"],
    icon: <Sparkles className="text-indigo-400 w-6 h-6" />,
    color: "from-indigo-500/20 to-violet-500/10",
    glowColor: "rgba(99, 102, 241, 0.4)"
  },
  {
    title: "BusinessVerse AI",
    desc: "BusinessVerse AI is an intelligent business analytics platform that uses AI to transform business data into actionable insights, automated reports, and smarter decisions. It helps businesses analyze performance, identify trends and problems, and support data-driven decision-making.",
    tech: ["React", "Vite", "Tailwind CSS", "Generative AI"],
    icon: <BarChart2 className="text-violet-400 w-6 h-6" />,
    color: "from-violet-500/20 to-purple-500/10",
    glowColor: "rgba(139, 92, 246, 0.4)",
    github: "https://github.com/mahalaxmi-09/BusinessVerseAi",
    live: "https://business-verse-ai.vercel.app/"
  },
  {
    title: "AI Closure Report",
    desc: "AI Closure Report is an AI-powered platform designed to simplify the process of generating professional project closure reports. It analyzes project information and produces structured reports, summaries, insights, and documentation, reducing manual effort and making project reporting more efficient.",
    tech: ["Next.js", "Tailwind CSS", "Express", "SQLite"],
    icon: <FileText className="text-indigo-400 w-6 h-6" />,
    color: "from-indigo-500/20 to-blue-500/10",
    glowColor: "rgba(79, 70, 229, 0.4)",
    github: "https://github.com/mahalaxmi-09/project-report",
    live: "https://project-report-dusky.vercel.app/"
  },
  {
    title: "DevMirror AI",
    desc: "DevMirror AI is an AI-powered developer platform that helps developers identify, understand, and solve coding errors. It provides intelligent debugging assistance, analyzes code and error messages, and suggests solutions to make debugging faster and easier.",
    tech: ["React", "Tailwind CSS", "Vite", "Gemini API"],
    icon: <Code className="text-emerald-400 w-6 h-6" />,
    color: "from-emerald-500/20 to-teal-500/10",
    glowColor: "rgba(16, 185, 129, 0.4)",
    github: "https://github.com/mahalaxmi-09/devmirror",
    live: "https://devmirror-mu.vercel.app/"
  },
  {
    title: "RazorPay Project",
    desc: "An AI-powered payment and business solution project focused on simplifying digital payment workflows, improving transaction handling, and providing a modern interface for managing payment-related operations.",
    tech: ["React", "Tailwind CSS", "Razorpay API", "Node.js"],
    icon: <CreditCard className="text-blue-400 w-6 h-6" />,
    color: "from-blue-500/20 to-indigo-500/10",
    glowColor: "rgba(59, 130, 246, 0.4)",
    github: "https://github.com/mahalaxmi-09/Razorpay-Ai",
    live: "https://razorpayai.vercel.app/"
  }
];

function ProjectCard({ project }) {
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);

  const rX = useSpring(rotateX, { damping: 25, stiffness: 220 });
  const rY = useSpring(rotateY, { damping: 25, stiffness: 220 });

  const handleMouseMove = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    
    // Position of mouse relative to card center: [-width/2, width/2]
    const mouseX = e.clientX - rect.left - width / 2;
    const mouseY = e.clientY - rect.top - height / 2;
    
    // Convert to degree rotations (e.g. max 12deg tilt)
    const tiltX = (mouseY / height) * 16;
    const tiltY = (mouseX / width) * -16;
    
    setRotateX(tiltX);
    setRotateY(tiltY);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX: rX,
        rotateY: rY,
        transformStyle: 'preserve-3d',
      }}
      className="glass-card glass-card-hover p-8 rounded-3xl relative flex flex-col justify-between group h-[300px] border border-purple-500/10 cursor-pointer overflow-hidden transition-all duration-300 interactive-item"
    >
      {/* Background Gradient Spot on Hover */}
      <div 
        className={`absolute inset-0 bg-gradient-to-tr ${project.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10`}
        style={{
          boxShadow: `inset 0 0 30px ${project.glowColor}`
        }}
      />

      {/* Top Bar with Icon & Actions */}
      <div className="flex justify-between items-center" style={{ transform: 'translateZ(30px)' }}>
        <div className="p-3 bg-white/5 border border-white/10 rounded-2xl group-hover:scale-110 transition-transform duration-300 shadow-md">
          {project.icon}
        </div>
        <div className="flex space-x-2 text-purple-300/40 group-hover:text-purple-200 transition-colors">
          <a 
            href={project.github || "https://github.com/mahalaxmi-09"} 
            target="_blank" 
            rel="noreferrer" 
            className="p-1 hover:text-white transition-colors" 
            aria-label="GitHub Repository"
          >
            <Github size={16} />
          </a>
          {project.live ? (
            <a 
              href={project.live} 
              target="_blank" 
              rel="noreferrer" 
              className="p-1 hover:text-white transition-colors" 
              aria-label="Live Demo"
            >
              <ExternalLink size={16} />
            </a>
          ) : (
            <span className="p-1 hover:text-white transition-colors">
              <ExternalLink size={16} />
            </span>
          )}
        </div>
      </div>

      {/* Content details */}
      <div className="space-y-3 mt-4" style={{ transform: 'translateZ(40px)' }}>
        <h3 className="font-outfit font-extrabold text-lg text-white group-hover:text-purple-200 transition-colors duration-300 text-left">
          {project.title}
        </h3>
        <p className="text-purple-100/50 text-xs font-sans font-light leading-relaxed text-left line-clamp-3">
          {project.desc}
        </p>
      </div>

      {/* Footer Tags */}
      <div className="flex flex-wrap gap-1.5 pt-4 border-t border-white/5 mt-auto" style={{ transform: 'translateZ(25px)' }}>
        {project.tech.map((tag) => (
          <span 
            key={tag} 
            className="text-[10px] font-bold font-space uppercase tracking-wider text-purple-300/70 bg-purple-500/10 px-2.5 py-1 rounded-md border border-purple-500/10"
          >
            {tag}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1, 
      transition: { staggerChildren: 0.12 }
    }
  };

  return (
    <section id="projects" className="py-24 relative overflow-hidden bg-[#03000a]/30">
      
      {/* Background Soft Purple Spot */}
      <div className="absolute bottom-1/4 left-1/2 -translate-x-1/2 w-[350px] h-[350px] bg-purple-600/5 rounded-full blur-[110px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col space-y-12">
          
          {/* Section Header */}
          <div className="flex flex-col space-y-4 text-left">
            <div className="flex items-center space-x-2">
              <span className="h-px w-8 bg-purple-500" />
              <span className="text-xs font-bold tracking-widest uppercase font-space text-purple-400">
                Created Applications
              </span>
            </div>
            <h2 className="font-outfit text-3xl md:text-5xl font-extrabold text-white">
              My <span className="text-gradient-purple glow-text-purple">Projects</span>
            </h2>
          </div>

          {/* Cards Grid */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
          >
            {projects.map((project, index) => (
              <ProjectCard key={index} project={project} />
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  );
}
