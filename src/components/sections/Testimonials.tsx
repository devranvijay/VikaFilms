"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { TESTIMONIALS } from "@/lib/constants";
import RevealOnScroll from "@/components/ui/RevealOnScroll";

export default function Testimonials() {
  const [index,  setIndex]  = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setIndex((p) => (p + 1) % TESTIMONIALS.length), 5500);
    return () => clearInterval(t);
  }, [paused]);

  const current = TESTIMONIALS[index];

  return (
    <section className="bg-[#080808] w-full py-24 md:py-32 border-t border-white/[0.07] overflow-hidden">
      <div className="px-8 md:px-14 lg:px-20">

        {/* Label */}
        <RevealOnScroll>
          <p className="font-sans text-[0.58rem] tracking-[0.42em] uppercase text-text-muted mb-14 md:mb-20">
            Client Stories
          </p>
        </RevealOnScroll>

        {/* Quote area */}
        <div
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {/* Stars */}
          <div className="flex items-center gap-1.5 mb-10">
            {Array.from({ length: 5 }).map((_, i) => (
              <svg key={i} viewBox="0 0 20 20" fill="currentColor" className="w-3.5 h-3.5 text-gold">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 0 0 .95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 0 0-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 0 0-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 0 0-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 0 0 .951-.69l1.07-3.292Z" />
              </svg>
            ))}
          </div>

          {/* Quote text */}
          <div className="min-h-[160px] md:min-h-[140px] mb-10">
            <AnimatePresence mode="wait">
              <motion.blockquote
                key={index}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={  { opacity: 0, y: -16 }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                className="font-accent italic text-2xl md:text-3xl lg:text-[2.2rem]
                  text-text leading-[1.55] max-w-4xl"
              >
                &ldquo;{current.quote}&rdquo;
              </motion.blockquote>
            </AnimatePresence>
          </div>

          {/* Author + navigation */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={`author-${index}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={  { opacity: 0 }}
                transition={{ duration: 0.35 }}
                className="flex items-center gap-5"
              >
                <div className="w-8 h-[1px] bg-gold/50" />
                <div className="flex flex-col gap-0.5">
                  <span className="font-sans font-semibold text-[0.65rem] tracking-[0.22em] uppercase text-gold">
                    {current.name}
                  </span>
                  <span className="font-sans text-[0.55rem] tracking-[0.18em] uppercase text-text-muted">
                    {current.detail}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Dot indicators */}
            <div className="flex items-center gap-2.5">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIndex(i)}
                  aria-label={`Go to testimonial ${i + 1}`}
                  className={`rounded-none transition-all duration-400 ${
                    i === index
                      ? "w-8 h-[2px] bg-gold"
                      : "w-[6px] h-[6px] bg-white/15 hover:bg-white/30 rounded-full"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
