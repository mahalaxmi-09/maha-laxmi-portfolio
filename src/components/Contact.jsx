import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Github, Linkedin, Send, CheckCircle2, User, FileText, MessageSquare, Phone, MessageCircle } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle, sending, success

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    
    setStatus('sending');
    
    setTimeout(() => {
      setStatus('success');
      
      // Construct the WhatsApp message body
      const wpMessage = `*New Portfolio Message*\n\n` + 
                        `*Name:* ${formData.name}\n` +
                        `*Email:* ${formData.email}\n` +
                        `*Subject:* ${formData.subject || 'N/A'}\n\n` +
                        `*Message:*\n${formData.message}`;
                        
      const encodedMessage = encodeURIComponent(wpMessage);
      
      // Redirect to WhatsApp chat with prefilled text
      const waUrl = `https://wa.me/918555858079?text=${encodedMessage}`;
      window.open(waUrl, '_blank');
      
      // Clear form
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setStatus('idle'), 4000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-[#03000a]/50">
      
      {/* Background Glow */}
      <div className="absolute bottom-10 left-10 w-[300px] h-[300px] bg-purple-900/10 rounded-full blur-[100px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col space-y-12">
          
          {/* Section Header */}
          <div className="flex flex-col space-y-4 text-left">
            <div className="flex items-center space-x-2">
              <span className="h-px w-8 bg-purple-500" />
              <span className="text-xs font-bold tracking-widest uppercase font-space text-purple-400">
                Get In Touch
              </span>
            </div>
            <h2 className="font-outfit text-3xl md:text-5xl font-extrabold text-white">
              Contact <span className="text-gradient-purple glow-text-purple">Me</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-6xl w-full mx-auto">
            
            {/* Left Column: Social & Info Cards */}
            <div className="lg:col-span-5 flex flex-col space-y-4 text-left justify-center">
              <p className="text-purple-200/60 font-sans text-sm md:text-base font-light leading-relaxed mb-4">
                Have a question, an internship opportunity, or want to collaborate on an AI project? Send me a message and I'll get back to you as soon as possible!
              </p>

              {/* Phone / WhatsApp Card */}
              <a 
                href="https://wa.me/918555858079"
                target="_blank"
                rel="noreferrer"
                className="glass-card glass-card-hover p-5 rounded-2xl flex items-center space-x-4 border border-purple-500/10 interactive-item group"
              >
                <div className="p-3 bg-purple-500/15 rounded-xl border border-purple-500/20 text-purple-400 group-hover:scale-110 transition-transform">
                  <Phone size={20} />
                </div>
                <div>
                  <h4 className="text-[10px] font-space tracking-wider uppercase text-purple-400 font-semibold">Call / WhatsApp</h4>
                  <p className="text-sm text-white font-bold font-sans mt-0.5">+91 8555858079</p>
                </div>
              </a>

              {/* Email Card */}
              <a 
                href="mailto:mahalaxmigollakoti9@gmail.com"
                className="glass-card glass-card-hover p-5 rounded-2xl flex items-center space-x-4 border border-purple-500/10 interactive-item group"
              >
                <div className="p-3 bg-indigo-500/15 rounded-xl border border-indigo-500/20 text-indigo-400 group-hover:scale-110 transition-transform">
                  <Mail size={20} />
                </div>
                <div>
                  <h4 className="text-[10px] font-space tracking-wider uppercase text-purple-400 font-semibold">Email Me</h4>
                  <p className="text-sm text-white font-bold font-sans mt-0.5 break-all">mahalaxmigollakoti9@gmail.com</p>
                </div>
              </a>

              {/* LinkedIn Card */}
              <a 
                href="https://linkedin.com/in/maha-laxmi-gollakoti-9a543b374/"
                target="_blank"
                rel="noreferrer"
                className="glass-card glass-card-hover p-5 rounded-2xl flex items-center space-x-4 border border-purple-500/10 interactive-item group"
              >
                <div className="p-3 bg-blue-500/15 rounded-xl border border-blue-500/20 text-blue-400 group-hover:scale-110 transition-transform">
                  <Linkedin size={20} />
                </div>
                <div>
                  <h4 className="text-[10px] font-space tracking-wider uppercase text-purple-400 font-semibold">LinkedIn</h4>
                  <p className="text-sm text-white font-bold font-sans mt-0.5">maha-laxmi-gollakoti-9a543b374</p>
                </div>
              </a>

              {/* GitHub Card */}
              <a 
                href="https://github.com/mahalaxmi-09"
                target="_blank"
                rel="noreferrer"
                className="glass-card glass-card-hover p-5 rounded-2xl flex items-center space-x-4 border border-purple-500/10 interactive-item group"
              >
                <div className="p-3 bg-white/5 rounded-xl border border-white/10 text-purple-200 group-hover:scale-110 transition-transform">
                  <Github size={20} />
                </div>
                <div>
                  <h4 className="text-[10px] font-space tracking-wider uppercase text-purple-400 font-semibold">GitHub</h4>
                  <p className="text-sm text-white font-bold font-sans mt-0.5">mahalaxmi-09</p>
                </div>
              </a>
            </div>

            {/* Right Column: Contact Form */}
            <div className="lg:col-span-7 w-full">
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ type: 'spring', stiffness: 100, damping: 15 }}
                className="glass-card p-8 md:p-10 rounded-[2rem] border border-purple-500/15 shadow-xl relative overflow-hidden"
              >
                <form onSubmit={handleSubmit} className="flex flex-col space-y-5 text-left">
                  
                  {/* Name Input */}
                  <div className="flex flex-col space-y-1.5">
                    <label htmlFor="name" className="text-xs font-semibold uppercase tracking-wider text-purple-300 font-space flex items-center space-x-1">
                      <User size={12} className="text-purple-400" />
                      <span>Full Name</span>
                    </label>
                    <input 
                      type="text" 
                      id="name" 
                      name="name" 
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your Name"
                      className="w-full bg-[#0a0518]/60 border border-purple-500/15 focus:border-purple-500 focus:shadow-[0_0_15px_rgba(168,85,247,0.3)] rounded-xl py-3.5 px-4 text-sm text-white font-sans font-light placeholder-purple-300/20 outline-none transition-all duration-300 interactive-item"
                    />
                  </div>

                  {/* Email Input */}
                  <div className="flex flex-col space-y-1.5">
                    <label htmlFor="email" className="text-xs font-semibold uppercase tracking-wider text-purple-300 font-space flex items-center space-x-1">
                      <Mail size={12} className="text-purple-400" />
                      <span>Email Address</span>
                    </label>
                    <input 
                      type="email" 
                      id="email" 
                      name="email" 
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="your.email@domain.com"
                      className="w-full bg-[#0a0518]/60 border border-purple-500/15 focus:border-purple-500 focus:shadow-[0_0_15px_rgba(168,85,247,0.3)] rounded-xl py-3.5 px-4 text-sm text-white font-sans font-light placeholder-purple-300/20 outline-none transition-all duration-300 interactive-item"
                    />
                  </div>

                  {/* Subject Input */}
                  <div className="flex flex-col space-y-1.5">
                    <label htmlFor="subject" className="text-xs font-semibold uppercase tracking-wider text-purple-300 font-space flex items-center space-x-1">
                      <FileText size={12} className="text-purple-400" />
                      <span>Subject (Optional)</span>
                    </label>
                    <input 
                      type="text" 
                      id="subject" 
                      name="subject" 
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="Opportunity / Collaboration"
                      className="w-full bg-[#0a0518]/60 border border-purple-500/15 focus:border-purple-500 focus:shadow-[0_0_15px_rgba(168,85,247,0.3)] rounded-xl py-3.5 px-4 text-sm text-white font-sans font-light placeholder-purple-300/20 outline-none transition-all duration-300 interactive-item"
                    />
                  </div>

                  {/* Message Input */}
                  <div className="flex flex-col space-y-1.5">
                    <label htmlFor="message" className="text-xs font-semibold uppercase tracking-wider text-purple-300 font-space flex items-center space-x-1">
                      <MessageSquare size={12} className="text-purple-400" />
                      <span>Message</span>
                    </label>
                    <textarea 
                      id="message" 
                      name="message" 
                      required
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Hello! I would love to connect..."
                      className="w-full bg-[#0a0518]/60 border border-purple-500/15 focus:border-purple-500 focus:shadow-[0_0_15px_rgba(168,85,247,0.3)] rounded-xl py-3.5 px-4 text-sm text-white font-sans font-light placeholder-purple-300/20 outline-none resize-none transition-all duration-300 interactive-item"
                    />
                  </div>

                  {/* Submit Button */}
                  <button 
                    type="submit"
                    disabled={status === 'sending' || status === 'success'}
                    className="flex items-center justify-center space-x-2 px-6 py-4 bg-purple-600 hover:bg-purple-500 disabled:bg-purple-900/40 text-white font-space text-sm font-semibold tracking-wider uppercase rounded-xl transition-all duration-300 shadow-[0_0_20px_rgba(168,85,247,0.35)] border border-purple-400/30 w-full interactive-item mt-2"
                  >
                    <AnimatePresence mode="wait">
                      {status === 'idle' && (
                        <motion.div key="idle" className="flex items-center space-x-2" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                          <Send size={16} />
                          <span>Send Message</span>
                        </motion.div>
                      )}
                      {status === 'sending' && (
                        <motion.div key="sending" className="flex items-center space-x-2" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                          <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path>
                          </svg>
                          <span>Opening WhatsApp Chat...</span>
                        </motion.div>
                      )}
                      {status === 'success' && (
                        <motion.div key="success" className="flex items-center space-x-2 text-green-300" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                          <CheckCircle2 size={16} />
                          <span>Message Prepared!</span>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </button>
                  
                  {/* Info Tooltip */}
                  <p className="text-[10px] text-purple-300/30 text-center font-sans">
                    * Submitting the form opens a WhatsApp message directly pre-populated with your request to quickly connect.
                  </p>

                </form>
              </motion.div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
