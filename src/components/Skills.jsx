import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, Layout, ShieldAlert, Cpu } from 'lucide-react';

const categories = [
  { id: 'all', name: 'All Skills', icon: null },
  { id: 'programming', name: 'Programming', icon: <Terminal size={14} /> },
  { id: 'frontend', name: 'Frontend', icon: <Layout size={14} /> },
  { id: 'cs', name: 'CS Core', icon: <ShieldAlert size={14} /> },
  { id: 'ai', name: 'AI & Automation', icon: <Cpu size={14} /> }
];

const skills = [
  // Programming
  { name: 'Python', percentage: 85, category: 'programming' },
  { name: 'JavaScript', percentage: 80, category: 'programming' },
  { name: 'HTML5', percentage: 90, category: 'programming' },
  { name: 'CSS3', percentage: 85, category: 'programming' },
  { name: 'SQL', percentage: 80, category: 'programming' },
  // Frontend
  { name: 'React JS', percentage: 85, category: 'frontend' },
  { name: 'Tailwind CSS', percentage: 90, category: 'frontend' },
  // CS
  { name: 'OOPS', percentage: 75, category: 'cs' },
  { name: 'DBMS', percentage: 80, category: 'cs' },
  // AI & Productivity
  { name: 'Generative AI', percentage: 88, category: 'ai' },
  { name: 'Prompt Engineering', percentage: 92, category: 'ai' },
  { name: 'AI Tools', percentage: 90, category: 'ai' },
  { name: 'AI Automation', percentage: 82, category: 'ai' }
];

export default function Skills() {
  const [activeTab, setActiveTab] = useState('all');

  const filteredSkills = activeTab === 'all' 
    ? skills 
    : skills.filter(skill => skill.category === activeTab);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { type: 'spring', stiffness: 100, damping: 15 } }
  };

  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-[#03000a]/50">
      
      {/* Background Soft Purple Spot */}
      <div className="absolute top-1/2 right-10 w-[300px] h-[300px] bg-indigo-900/10 rounded-full blur-[90px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col space-y-12 text-left">
          
          {/* Section Header */}
          <div className="flex flex-col space-y-4">
            <div className="flex items-center space-x-2">
              <span className="h-px w-8 bg-purple-500" />
              <span className="text-xs font-bold tracking-widest uppercase font-space text-purple-400">
                Technical Toolkit
              </span>
            </div>
            <h2 className="font-outfit text-3xl md:text-5xl font-extrabold text-white">
              Skills & <span className="text-gradient-purple glow-text-purple">Abilities</span>
            </h2>
          </div>

          {/* Interactive Category Selector Tabs */}
          <div className="flex flex-wrap gap-2 pb-4 border-b border-white/5">
            {categories.map(category => (
              <button
                key={category.id}
                onClick={() => setActiveTab(category.id)}
                className={`relative flex items-center space-x-2 px-5 py-2.5 rounded-full text-xs font-semibold tracking-wide uppercase font-space border transition-all duration-300 interactive-item ${
                  activeTab === category.id 
                    ? 'border-purple-500 text-white' 
                    : 'border-white/5 text-purple-200/50 hover:text-white hover:bg-white/5'
                }`}
              >
                {category.icon && <span className="shrink-0">{category.icon}</span>}
                <span>{category.name}</span>
                {activeTab === category.id && (
                  <motion.div
                    layoutId="activeTabGlow"
                    className="absolute inset-0 bg-purple-500/10 rounded-full -z-10 shadow-[0_0_15px_rgba(168,85,247,0.15)]"
                    transition={{ type: 'spring', stiffness: 350, damping: 25 }}
                  />
                )}
              </button>
            ))}
          </div>

          {/* Skills Grid with Animated Bars */}
          <motion.div 
            layout
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 max-w-5xl"
          >
            <AnimatePresence mode="popLayout">
              {filteredSkills.map(skill => (
                <motion.div
                  key={skill.name}
                  layout
                  variants={itemVariants}
                  initial="hidden"
                  animate="visible"
                  exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.15 } }}
                  className="glass-card p-6 rounded-2xl flex flex-col space-y-3 relative group overflow-hidden"
                >
                  <div className="flex justify-between items-center">
                    <span className="font-outfit font-bold text-sm text-white group-hover:text-purple-300 transition-colors">
                      {skill.name}
                    </span>
                    <span className="font-space text-xs font-bold text-purple-400">
                      {skill.percentage}%
                    </span>
                  </div>

                  {/* Animated Skill Bar Track */}
                  <div className="w-full h-2.5 bg-purple-950/20 rounded-full border border-white/5 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.percentage}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.2, ease: 'easeOut' }}
                      className="h-full rounded-full bg-gradient-to-r from-purple-600 via-purple-500 to-indigo-500 shadow-[0_0_10px_rgba(168,85,247,0.5)]"
                    />
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
