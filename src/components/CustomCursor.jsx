import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CustomCursor() {
  const [hidden, setHidden] = useState(true);
  const [hovered, setHovered] = useState(false);

  // Exact coordinates of cursor
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  // Smooth spring configuration for the cursor trail
  const springConfig = { damping: 35, stiffness: 320, mass: 0.5 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    const moveCursor = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (hidden) setHidden(false);
    };

    const handleMouseLeave = () => setHidden(true);
    const handleMouseEnter = () => setHidden(false);

    window.addEventListener('mousemove', moveCursor);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    // Apply cursor-hiding class to body
    document.body.classList.add('custom-cursor-active');

    // Handle hover states on interactive elements
    const handleMouseOver = (e) => {
      const target = e.target;
      if (!target) return;
      
      const isInteractive = 
        target.tagName === 'A' || 
        target.tagName === 'BUTTON' || 
        target.closest('a') || 
        target.closest('button') || 
        target.closest('input') || 
        target.closest('textarea') || 
        target.closest('[role="button"]') ||
        target.closest('.interactive-item');
      
      setHovered(!!isInteractive);
    };

    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      window.removeEventListener('mouseover', handleMouseOver);
      document.body.classList.remove('custom-cursor-active');
    };
  }, [hidden, cursorX, cursorY]);

  if (hidden) return null;

  return (
    <>
      {/* Outer Trail (Spring Lagged Glow) */}
      <motion.div
        className="fixed top-0 left-0 w-5 h-5 rounded-full border border-purple-400/40 bg-purple-500/5 pointer-events-none z-50 -translate-x-1/2 -translate-y-1/2 hidden lg:block backdrop-blur-[0.5px] transition-colors duration-300"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
          scale: hovered ? 1.4 : 1,
        }}
      />
      {/* Inner Dot (Instant Response) */}
      <motion.div
        className="fixed top-0 left-0 w-1.5 h-1.5 bg-purple-300 rounded-full pointer-events-none z-50 -translate-x-1/2 -translate-y-1/2 hidden lg:block shadow-[0_0_6px_#c084fc]"
        style={{
          x: cursorX,
          y: cursorY,
          scale: hovered ? 0.5 : 1,
        }}
      />
    </>
  );
}
