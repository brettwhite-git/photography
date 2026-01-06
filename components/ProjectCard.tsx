
import React from 'react';
import { motion } from 'framer-motion';
import { Project } from '../types';

interface ProjectCardProps {
  project: Project;
  onClick: (id: string) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, onClick }) => {
  return (
    <motion.div
      whileHover={{ y: -10 }}
      className="group flex-shrink-0 cursor-pointer transition-all duration-700 w-[280px] md:w-[420px]"
      onClick={() => onClick(project.id)}
    >
      <div className="relative overflow-hidden aspect-[3/4] bg-neutral-200">
        <motion.img
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          src={project.imageUrl}
          alt={project.title}
          className="w-full h-full object-cover grayscale-[0.2] hover:grayscale-0 transition-all duration-700"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-500" />
      </div>

      <div className="mt-6 flex justify-between items-start text-neutral-500 font-light px-1">
        <div className="space-y-1">
          <span className="text-[10px] tracking-widest block opacity-60">
            / {project.number}
          </span>
          <h3 className="text-xl md:text-2xl font-serif italic text-neutral-800 lowercase leading-tight">
            {project.title}
          </h3>
        </div>
        <div className="text-right space-y-1">
          <span className="text-[10px] tracking-widest block opacity-60">
            {project.year}
          </span>
          <span className="text-[9px] uppercase tracking-tighter block font-medium opacity-40">
            {project.category}
          </span>
        </div>
      </div>
    </motion.div>
  );
};
