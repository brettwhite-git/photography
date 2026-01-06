
import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { ProjectCard } from '../components/ProjectCard';
import { ProjectOverlay } from '../components/ProjectOverlay';
import { PROJECTS } from '../constants';
import { Project } from '../types';

export const Home: React.FC = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const { scrollXProgress } = useScroll({ container: scrollRef });
  const scaleX = useSpring(scrollXProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const checkScroll = () => {
    if (scrollRef.current) {
      // Logic for scroll indicators if needed
    }
  };

  useEffect(() => {
    checkScroll();
    window.addEventListener('resize', checkScroll);
    return () => window.removeEventListener('resize', checkScroll);
  }, []);

  return (
    <main className="min-h-screen pt-32 pb-12 overflow-hidden flex flex-col justify-center">
      <div className="px-12 mb-8">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-[11px] uppercase tracking-[0.4em] font-semibold text-neutral-400"
        >
          Selected Works
        </motion.h2>
      </div>

      <div
        ref={scrollRef}
        onScroll={checkScroll}
        className="scroll-container flex gap-8 md:gap-12 overflow-x-auto pb-12 snap-x no-scrollbar scroll-smooth"
      >
        {PROJECTS.map((project, idx) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 + idx * 0.1, duration: 0.8 }}
            className={`snap-start ${idx === 0 ? 'pl-12' : ''}`}
          >
            <ProjectCard
              project={project}
              onClick={() => setActiveProject(project)}
            />
          </motion.div>
        ))}
        <div className="w-[148px] flex-shrink-0" />
      </div>

      <div className="fixed bottom-12 left-0 w-full px-12 flex justify-between items-end pointer-events-none">
        <div className="w-1/4 h-[1px] bg-neutral-200 relative overflow-hidden pointer-events-auto">
          <motion.div 
            style={{ scaleX }}
            className="absolute top-0 left-0 w-full h-full bg-neutral-800 origin-left"
          />
        </div>

        <div className="text-right">
          <p className="text-[10px] uppercase tracking-[0.2em] text-neutral-400 font-light">
            © copyright 2026
          </p>
        </div>
      </div>

      <ProjectOverlay 
        project={activeProject} 
        onClose={() => setActiveProject(null)} 
      />
    </main>
  );
};
