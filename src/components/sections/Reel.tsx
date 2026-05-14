"use client";

import { useState } from "react";
import RevealOnScroll from "@/components/ui/RevealOnScroll";
import VideoModal from "@/components/ui/VideoModal";

export default function Reel() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <section className="relative w-full bg-[#080808] border-t border-white/[0.07] overflow-hidden">

      {/* Subtle radial glow behind content */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_50%_50%,rgba(201,168,76,0.04),transparent)] pointer-events-none" />

      <div className="px-8 md:px-14 lg:px-20 py-28 md:py-40 flex flex-col md:flex-row md:items-center justify-between gap-16">

        <RevealOnScroll>
          <div>
            <p className="font-sans text-[0.58rem] tracking-[0.42em] uppercase text-text-muted mb-8">
              The Showreel
            </p>
            <h2 className="font-display font-light leading-[0.85] tracking-[-0.025em] text-text">
              <span className="block text-[clamp(3.5rem,9vw,7.5rem)]">Watch</span>
              <span className="block text-[clamp(3.5rem,9vw,7.5rem)] pl-[6vw] md:pl-[4vw]">
                the Story.
              </span>
            </h2>
            <p className="font-sans text-sm text-text-muted mt-8 max-w-[260px] leading-relaxed">
              5 minutes. Every discipline. One unified cinematic voice.
            </p>
          </div>
        </RevealOnScroll>

        <RevealOnScroll delay={0.15}>
          <button
            onClick={() => setModalOpen(true)}
            aria-label="Play showreel"
            className="group relative flex-shrink-0 w-36 h-36 md:w-44 md:h-44
              border border-white/[0.18] flex items-center justify-center
              hover:bg-white hover:border-white transition-all duration-500"
          >
            {/* Play icon */}
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              className="w-9 h-9 md:w-11 md:h-11 text-white
                group-hover:text-black transition-colors duration-300 ml-1.5"
            >
              <path d="M8 5v14l11-7z" />
            </svg>

            {/* Circular rotating text */}
            <div className="absolute inset-0 animate-spin-slow pointer-events-none" aria-hidden>
              <svg viewBox="0 0 100 100" className="w-full h-full">
                <defs>
                  <path
                    id="reel-circle"
                    d="M 50,50 m -38,0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0"
                  />
                </defs>
                <text
                  className="fill-current text-text-dim"
                  style={{ fontSize: "6.8px", letterSpacing: "2.5px" }}
                >
                  <textPath href="#reel-circle">
                    PLAY · SHOWREEL · VIKA FILMS · PLAY · SHOWREEL ·
                  </textPath>
                </text>
              </svg>
            </div>
          </button>
        </RevealOnScroll>

      </div>

      {/* Bottom rule */}
      <div className="h-[1px] bg-white/[0.07]" />

      <VideoModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </section>
  );
}
