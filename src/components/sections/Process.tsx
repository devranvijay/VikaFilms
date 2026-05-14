"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";
import { PROCESS } from "@/lib/constants";
import RevealOnScroll from "@/components/ui/RevealOnScroll";

interface StepProps {
  step: { step: string; title: string; desc: string };
  index: number;
  scrollYProgress: MotionValue<number>;
}

function ProcessStep({ step, index, scrollYProgress }: StepProps) {
  const start    = index * 0.25;
  const isActive = useTransform(
    scrollYProgress,
    [Math.max(0, start - 0.05), Math.min(1, start + 0.18)],
    [0, 1]
  );
  const numColor = useTransform(isActive, [0, 1], ["rgba(201,168,76,0.2)", "rgba(201,168,76,1)"]);
  const opacity  = useTransform(isActive, [0, 1], [0.4, 1]);

  return (
    <motion.div
      style={{ opacity }}
      className="flex flex-col gap-5 pt-8 border-t border-white/[0.07]
        hover:border-white/[0.14] transition-colors duration-400 group"
    >
      <div className="flex items-start justify-between">
        <motion.span
          style={{ color: numColor }}
          className="font-display text-5xl md:text-6xl leading-none font-light"
        >
          {step.step}
        </motion.span>
        <motion.div
          style={{ opacity: isActive }}
          className="w-1.5 h-1.5 rounded-full bg-gold mt-3"
        />
      </div>

      <div>
        <h3 className="font-sans font-semibold text-[0.7rem] tracking-[0.22em] uppercase text-text mb-3">
          {step.title}
        </h3>
        <p className="font-sans text-sm text-text-muted leading-relaxed">
          {step.desc}
        </p>
      </div>
    </motion.div>
  );
}

export default function Process() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 70%", "end 40%"],
  });

  return (
    <section
      id="process"
      ref={containerRef}
      className="bg-[#0d0c0c] w-full py-24 md:py-32"
    >
      <div className="px-8 md:px-14 lg:px-20">

        {/* Header */}
        <RevealOnScroll className="mb-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6
            pb-12 md:pb-14 border-b border-white/[0.07]">
            <div>
              <p className="font-sans text-[0.58rem] tracking-[0.42em] uppercase text-text-muted mb-4">
                How We Work
              </p>
              <h2 className="font-display font-light text-5xl md:text-6xl lg:text-7xl text-text
                tracking-[-0.025em] leading-[0.88]">
                The Process
              </h2>
            </div>
            <p className="font-sans text-sm text-text-muted max-w-xs leading-relaxed md:text-right">
              A cinematic workflow built from years of experience across every format and scale.
            </p>
          </div>
        </RevealOnScroll>

        {/* Scroll progress bar */}
        <div className="hidden md:block w-full h-[1px] bg-white/[0.05] mb-0 relative overflow-hidden">
          <motion.div
            className="absolute inset-y-0 left-0 bg-gold origin-left"
            style={{ scaleX: scrollYProgress }}
          />
        </div>

        {/* Steps grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-x-6">
          {PROCESS.map((step, index) => (
            <ProcessStep
              key={step.step}
              step={step}
              index={index}
              scrollYProgress={scrollYProgress}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
