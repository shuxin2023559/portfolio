"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import ProjectCard from "@/components/ProjectCard";
import { staggerContainer, fadeInUp } from "@/lib/animations";

const projects = [
  {
    title: "Lumière Dashboard",
    description:
      "A sleek analytics dashboard with real-time data visualisation and intelligent insights powered by AI.",
    tags: ["UX Design", "Motion", "Dashboard"],
    imageUrl: "https://picsum.photos/seed/lumiere/800/500",
  },
  {
    title: "Aether Mobile App",
    description:
      "A mindful meditation app with immersive soundscapes and guided breathing exercises for daily calm.",
    tags: ["Mobile Design", "Branding", "UI Animation"],
    imageUrl: "https://picsum.photos/seed/aether/800/500",
  },
  {
    title: "Prism Design System",
    description:
      "A comprehensive design system with 200+ components, built for scale, consistency, and accessibility.",
    tags: ["Design System", "Figma", "Documentation"],
    imageUrl: "https://picsum.photos/seed/prism/800/500",
  },
  {
    title: "Voyager E-Commerce",
    description:
      "An immersive shopping experience with 3D product previews and fluid page transitions.",
    tags: ["E-Commerce", "3D", "WebGL"],
    imageUrl: "https://picsum.photos/seed/voyager/800/500",
  },
];

export default function Projects() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "start start"],
  });

  const sectionY = useTransform(scrollYProgress, [0, 0.3], [60, 0]);
  const sectionOpacity = useTransform(scrollYProgress, [0, 0.3], [0, 1]);

  return (
    <motion.section
      ref={ref}
      id="work"
      style={{ opacity: sectionOpacity, y: sectionY }}
      className="relative max-w-7xl mx-auto px-6 md:px-12 py-24 md:py-36"
    >
      {/* Section label */}
      <motion.div
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="mb-16"
      >
        <span className="text-[11px] tracking-[0.3em] uppercase text-gold/80">
          Selected Work
        </span>
        <h2 className="text-3xl md:text-5xl font-bold font-display tracking-tight text-white mt-4">
          Recent Projects
        </h2>
      </motion.div>

      {/* Project grid */}
      <motion.div
        variants={staggerContainer(0.1, 0.08)}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
        className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8"
      >
        {projects.map((project, i) => (
          <ProjectCard key={project.title} {...project} index={i} />
        ))}
      </motion.div>
    </motion.section>
  );
}
