"use client";

import { motion } from "framer-motion";
import { Github, Twitter, Dribbble, Linkedin, Mail, Heart } from "lucide-react";
import { fadeInUp } from "@/lib/animations";

const socialLinks = [
  { icon: Github, href: "#", label: "GitHub" },
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Dribbble, href: "#", label: "Dribbble" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Mail, href: "mailto:hello@shuxin.design", label: "Email" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <motion.footer
      id="contact"
      variants={fadeInUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-40px" }}
      className="relative border-t border-white/5"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-12 md:py-16">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Brand */}
          <div className="text-center md:text-left">
            <a
              href="#"
              className="text-lg font-semibold tracking-tight text-white hover:text-gold transition-colors duration-300"
            >
              shuxin<span className="text-gold">.</span>
            </a>
            <p className="text-white/30 text-sm mt-2">
              Let&apos;s work together — get in touch.
            </p>
          </div>

          {/* Social icons */}
          <div className="flex items-center gap-4">
            {socialLinks.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="w-9 h-9 rounded-full glass flex items-center justify-center text-white/40 hover:text-gold hover:border-gold/20 transition-all duration-300"
              >
                <Icon size={15} strokeWidth={1.5} />
              </a>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/20">
          <span>&copy; {currentYear} Shuxin. All rights reserved.</span>
          <span className="flex items-center gap-1">
            Crafted with <Heart size={10} className="text-gold/40" /> and
            attention to detail
          </span>
        </div>
      </div>
    </motion.footer>
  );
}
