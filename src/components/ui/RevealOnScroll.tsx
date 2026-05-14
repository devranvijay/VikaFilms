"use client";

import { motion, HTMLMotionProps } from "framer-motion";
import { fadeInUp } from "@/lib/animations";

interface RevealOnScrollProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode;
  variant?: any;
  delay?: number;
  threshold?: number;
  className?: string;
}

export default function RevealOnScroll({
  children,
  variant = fadeInUp,
  delay = 0,
  threshold = 0.2,
  className = "",
  ...props
}: RevealOnScrollProps) {
  return (
    <motion.div
      variants={variant}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: threshold }}
      transition={{ delay }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}
