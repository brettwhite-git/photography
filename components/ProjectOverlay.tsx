
import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Project } from '../types';

interface ProjectOverlayProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectOverlay: React.FC<ProjectOverlayProps> = ({ project, onClose }) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (project) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [project]);

  // Handle horizontal scroll with mouse wheel
  useEffect(() => {
    const el = scrollContainerRef.current;
    if (el) {
      const onWheel = (e: WheelEvent) => {
        if (e.deltaY === 0) return;
        e.preventDefault();
        // Use instant scroll instead of smooth to prevent sticky behavior
        el.scrollLeft += e.deltaY * 3;
      };
      el.addEventListener('wheel', onWheel, { passive: false });
      return () => el.removeEventListener('wheel', onWheel);
    }
  }, [project]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] bg-neutral-50 flex items-center"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="fixed top-12 right-12 z-[110] text-[11px] uppercase tracking-[0.4em] font-semibold hover:opacity-50 transition-opacity bg-white/80 backdrop-blur-md px-6 py-3 rounded-full border border-neutral-200"
          >
            [ close ]
          </button>

          <div
            ref={scrollContainerRef}
            className="scroll-container flex h-full w-full overflow-x-auto no-scrollbar snap-x snap-mandatory items-center"
          >
            {/* Title Section */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex-shrink-0 w-screen md:w-[60vw] h-full flex flex-col justify-center px-12 md:px-24 snap-start"
            >
              <span className="text-[10px] tracking-[0.5em] uppercase text-neutral-400 block mb-6">
                / {project.number} — {project.category}
              </span>
              <h1 className="text-6xl md:text-9xl font-serif italic mb-8 leading-tight">
                {project.title}
              </h1>
              <p className="max-w-md text-neutral-500 font-light text-lg leading-relaxed">
                {project.description}
              </p>
              <div className="mt-12 flex items-center gap-4 text-neutral-300">
                <div className="w-12 h-[1px] bg-neutral-300" />
                <span className="text-[10px] uppercase tracking-widest">Scroll to view gallery</span>
              </div>
            </motion.div>

            {/* Gallery Images */}
            {project.images.map((img, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: idx * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="flex-shrink-0 h-[70vh] w-auto px-12 md:px-24 snap-center flex items-center"
              >
                <img
                  src={img}
                  alt={`${project.title} gallery ${idx}`}
                  className="scroll-image h-full w-auto object-cover shadow-2xl grayscale-[0.1] hover:grayscale-0 transition-all duration-700"
                />
              </motion.div>
            ))}

            {/* End Section */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="flex-shrink-0 w-screen h-full flex flex-col items-center justify-center snap-end px-12"
            >
              <h2 className="text-4xl md:text-6xl font-serif italic opacity-40 mb-12">Fin.</h2>
              <button
                onClick={onClose}
                className="text-[10px] uppercase tracking-[0.4em] font-medium border border-neutral-800 px-12 py-5 hover:bg-neutral-800 hover:text-white transition-all duration-500"
              >
                Return to Portfolios
              </button>
            </motion.div>
          </div>

          {/* Progress Indicator */}
          <div className="fixed bottom-12 left-1/2 -translate-x-1/2 flex gap-2">
            <div className="w-24 h-[1px] bg-neutral-200 overflow-hidden">
               <motion.div className="h-full bg-neutral-800 w-full origin-left" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
