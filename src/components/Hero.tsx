"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import {
  letterReveal,
  subtitleReveal,
  scrollIndicatorBounce,
} from "@/lib/animations";
import { ArrowDown } from "lucide-react";

const name = "shuxin";
const subtitle = "Digital Designer & Creative Developer";
const description =
  "Crafting elegant digital experiences at the intersection of design and code.";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.95]);
  const y = useTransform(scrollYProgress, [0, 0.5], [0, 30]);

  return (
    <motion.section
      ref={ref}
      style={{ opacity, scale, y }}
      className="relative min-h-screen flex flex-col items-center justify-center px-6 md:px-12 text-center overflow-hidden"
    >
      {/* Ambient background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-gold/3 blur-[120px]" />
        <div className="absolute top-1/3 left-1/4 w-[400px] h-[400px] rounded-full bg-accent-purple/3 blur-[100px]" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto">
        {/* Name - letter by letter */}
        <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold font-display tracking-tight mb-6">
          <span className="flex justify-center flex-wrap">
            {name.split("").map((letter, i) => (
              <motion.span
                key={i}
                variants={letterReveal}
                initial="hidden"
                animate="visible"
                transition={{ delay: 0.3 + i * 0.05 }}
                className="inline-block text-white hover:text-gold transition-colors duration-300 cursor-default"
              >
                {letter === " " ? " " : letter}
              </motion.span>
            ))}
          </span>
        </h1>

        {/* Subtitle */}
        <motion.p
          variants={subtitleReveal}
          initial="hidden"
          animate="visible"
          transition={{ delay: 1.0 }}
          className="text-lg sm:text-xl md:text-2xl text-white/50 font-light tracking-wide mb-4"
        >
          {subtitle}
        </motion.p>

        {/* Description */}
        <motion.p
          variants={subtitleReveal}
          initial="hidden"
          animate="visible"
          transition={{ delay: 1.2 }}
          className="text-sm sm:text-base text-white/30 max-w-lg mx-auto leading-relaxed"
        >
          {description}
        </motion.p>
      </div>

      {/* Scroll indicator */}
      <motion.div
        variants={scrollIndicatorBounce}
        animate="animate"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/20"
      >
        <span className="text-[10px] tracking-[0.3em] uppercase">Scroll</span>
        <ArrowDown size={16} strokeWidth={1} />
      </motion.div>
    </motion.section>
  );
}
