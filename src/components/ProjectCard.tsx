"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

interface ProjectCardProps {
  title: string;
  description: string;
  tags: string[];
  imageUrl: string;
  index: number;
  href?: string;
}

export default function ProjectCard({
  title,
  description,
  tags,
  imageUrl,
  index,
  href = "#",
}: ProjectCardProps) {
  const isEven = index % 2 === 0;

  return (
    <motion.a
      href={href}
      initial={{ opacity: 0, x: isEven ? -40 : 40, y: 30 }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1],
        delay: index * 0.12,
      }}
      whileHover={{ y: -8, transition: { type: "spring", stiffness: 300, damping: 20 } }}
      className="group block glass rounded-2xl overflow-hidden card-glow cursor-pointer"
    >
      {/* Image container */}
      <div className="relative overflow-hidden aspect-[16/10]">
        <motion.div
          whileHover={{ scale: 1.05, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } }}
          className="w-full h-full"
        >
          <img
            src={imageUrl}
            alt={title}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        </motion.div>

        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-surface/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        {/* Arrow icon */}
        <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-surface/80 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
          <ArrowUpRight size={14} className="text-gold" />
        </div>
      </div>

      {/* Content */}
      <div className="p-6 md:p-8">
        <h3 className="text-xl md:text-2xl font-semibold text-white mb-3 group-hover:text-gold transition-colors duration-300">
          {title}
        </h3>
        <p className="text-white/40 text-sm leading-relaxed mb-5 line-clamp-2">
          {description}
        </p>
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="text-[11px] tracking-wide px-3 py-1 rounded-full bg-white/5 text-white/50 border border-white/5"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.a>
  );
}
