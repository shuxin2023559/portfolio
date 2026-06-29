import type { Variants, Transition } from "framer-motion";

// ============================================
// Transitions
// ============================================

export const smoothEase: Transition = {
  duration: 0.8,
  ease: [0.16, 1, 0.3, 1],
};

export const springBounce: Transition = {
  type: "spring",
  stiffness: 300,
  damping: 20,
};

export const slowEase: Transition = {
  duration: 1.2,
  ease: [0.16, 1, 0.3, 1],
};

// ============================================
// Stagger helpers
// ============================================

export const staggerContainer = (delayChildren = 0.1, staggerChildren = 0.08): Variants => ({
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      delayChildren,
      staggerChildren,
    },
  },
});

// ============================================
// Page Load Animations
// ============================================

export const pageFadeIn: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: smoothEase,
  },
};

// ============================================
// Hero / Text Reveal
// ============================================

export const letterReveal: Variants = {
  hidden: { opacity: 0, y: 20, rotateX: -90 },
  visible: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: {
      duration: 0.6,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

export const subtitleReveal: Variants = {
  hidden: { opacity: 0, y: 15 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

// ============================================
// Scroll In — staggered directions
// ============================================

export const scrollInLeft: Variants = {
  hidden: { opacity: 0, x: -40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: smoothEase,
  },
};

export const scrollInRight: Variants = {
  hidden: { opacity: 0, x: 40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: smoothEase,
  },
};

export const scrollInUp: Variants = {
  hidden: { opacity: 0, y: 60 },
  visible: {
    opacity: 1,
    y: 0,
    transition: smoothEase,
  },
};

export const scrollInScale: Variants = {
  hidden: { opacity: 0, scale: 0.92, y: 40 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: smoothEase,
  },
};

// ============================================
// Project Card Hover
// ============================================

export const cardHover = {
  rest: {
    y: 0,
    transition: springBounce,
  },
  hover: {
    y: -8,
    transition: springBounce,
  },
};

export const cardImageHover = {
  rest: { scale: 1 },
  hover: { scale: 1.05, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
};

// ============================================
// Scroll-indicator bounce
// ============================================

export const scrollIndicatorBounce: Variants = {
  animate: {
    y: [0, 12, 0],
    opacity: [0.5, 1, 0.5],
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
};

// ============================================
// Fade in from bottom (general-purpose)
// ============================================

export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: smoothEase,
  },
};
