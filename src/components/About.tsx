"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { fadeInUp } from "@/lib/animations";

export default function About() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "start start"],
  });

  const y = useTransform(scrollYProgress, [0, 0.3], [60, 0]);
  const opacity = useTransform(scrollYProgress, [0, 0.3], [0, 1]);

  return (
    <motion.section
      ref={ref}
      id="about"
      style={{ y, opacity }}
      className="relative max-w-7xl mx-auto px-6 md:px-12 py-24 md:py-36"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center">
        {/* Avatar */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex justify-center md:justify-end"
        >
          <div className="relative">
            {/* Glow ring */}
            <div className="absolute -inset-4 rounded-full bg-gradient-to-br from-gold/10 to-accent-purple/10 blur-xl" />

            <img
              src="https://picsum.photos/seed/portrait/400/400"
              alt="Portrait"
              className="relative w-56 h-56 md:w-72 md:h-72 rounded-full object-cover border border-white/10 shadow-2xl"
            />
          </div>
        </motion.div>

        {/* Text */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          transition={{ delay: 0.15 }}
          className="text-center md:text-left"
        >
          <span className="text-[11px] tracking-[0.3em] uppercase text-gold/80">
            About Me
          </span>
          <h2 className="text-3xl md:text-5xl font-bold font-display tracking-tight text-white mt-4 mb-6">
            Designer &amp; Developer based in Tokyo
          </h2>
          <p className="text-white/50 leading-relaxed max-w-md mx-auto md:mx-0">
            I craft digital experiences where design and engineering meet. With
            over six years of practice across brand identity, interactive
            design, and front-end development, I help products feel as good as
            they look — minimal, intentional, and deeply human.
          </p>

          {/* Quick stats */}
          <div className="flex justify-center md:justify-start gap-8 mt-8">
            {[
              { value: "6+", label: "Years Exp." },
              { value: "50+", label: "Projects" },
              { value: "15+", label: "Clients" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-2xl font-bold text-white gold-gradient-text">
                  {stat.value}
                </div>
                <div className="text-xs text-white/30 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
}
