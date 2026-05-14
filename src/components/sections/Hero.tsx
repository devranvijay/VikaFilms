"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import dynamic from "next/dynamic";
import Link from "next/link";

gsap.registerPlugin(ScrollTrigger);

const ParticleField = dynamic(() => import("@/components/ui/ParticleField"), {
  ssr: false,
});

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(contentRef.current, {
        yPercent: 22,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full min-h-screen overflow-hidden bg-[#080808] flex flex-col"
    >
      {/* Background video */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay muted loop playsInline
          poster="https://images.unsplash.com/photo-1500705479396-0e1d0bee4076?auto=format&fit=crop&w=1920&q=60"
          className="w-full h-full object-cover opacity-[0.18]"
        >
          <source src="https://videos.pexels.com/video-files/10992365/10992365-hd_1920_1080_30fps.mp4" type="video/mp4" />
          <source src="/videos/hero-loop.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-[#080808]/50 via-transparent to-[#080808]" />
      </div>

      <ParticleField />

      {/* Main content */}
      <div
        ref={contentRef}
        className="relative z-10 flex flex-col justify-between flex-1 px-8 md:px-14 lg:px-20 pt-28 pb-12"
      >
        {/* Eyebrow */}
        <div className="flex items-center gap-8 opacity-0 [animation:fadeIn_0.8s_ease_0.3s_forwards]">
          <p className="font-sans text-[0.58rem] tracking-[0.42em] uppercase text-text-muted">
            Mumbai&nbsp;·&nbsp;Est.&nbsp;2019
          </p>
          <div className="h-[1px] w-12 bg-white/[0.12]" />
          <p className="font-sans text-[0.58rem] tracking-[0.42em] uppercase text-text-muted">
            200+ Films
          </p>
        </div>

        {/* Headline block */}
        <div className="flex-1 flex flex-col justify-center py-8">
          <h1 className="font-display font-light leading-[0.83] tracking-[-0.025em] text-text">
            <span className="block overflow-hidden">
              <span
                className="block text-[clamp(4.5rem,14vw,12rem)] opacity-0
                  [animation:slideUpFade_1.1s_cubic-bezier(0.16,1,0.3,1)_0.45s_forwards]"
              >
                Crafting
              </span>
            </span>
            <span className="block overflow-hidden">
              <span
                className="block text-[clamp(4.5rem,14vw,12rem)] text-gradient-gold opacity-0
                  [animation:slideUpFade_1.1s_cubic-bezier(0.16,1,0.3,1)_0.6s_forwards]
                  pl-[6vw] md:pl-[10vw]"
              >
                Cinematic
              </span>
            </span>
            <span className="block overflow-hidden">
              <span
                className="block text-[clamp(4.5rem,14vw,12rem)] opacity-0
                  [animation:slideUpFade_1.1s_cubic-bezier(0.16,1,0.3,1)_0.75s_forwards]"
              >
                Legacies.
              </span>
            </span>
          </h1>
        </div>

        {/* Bottom row */}
        <div
          className="flex flex-col md:flex-row md:items-end justify-between gap-10
            opacity-0 [animation:fadeIn_1s_ease_1.3s_forwards]"
        >
          {/* Copy + CTAs */}
          <div className="flex flex-col gap-6 max-w-sm">
            <p className="font-sans text-sm text-text-muted leading-relaxed">
              Wedding films, event coverage &amp; brand reels crafted with
              the precision and soul of cinema.
            </p>
            <div className="flex items-center gap-5">
              <Link
                href="#contact"
                className="font-sans font-medium text-[0.62rem] tracking-[0.2em] uppercase
                  bg-gold text-black px-6 py-3
                  hover:bg-gold-light transition-colors duration-300"
              >
                Book a Film
              </Link>
              <Link
                href="#portfolio"
                className="font-sans font-medium text-[0.62rem] tracking-[0.2em] uppercase
                  text-text-muted hover:text-text transition-colors duration-300
                  flex items-center gap-2"
              >
                View Work
                <svg viewBox="0 0 16 16" fill="none" className="w-3 h-3" stroke="currentColor" strokeWidth="1.5">
                  <path d="M8 3v10M3 8l5 5 5-5" />
                </svg>
              </Link>
            </div>
          </div>

          {/* Stats */}
          <div className="flex items-end gap-10 md:gap-14">
            {[
              { value: "200+", label: "Films" },
              { value: "8",    label: "Years" },
              { value: "40+",  label: "Cities" },
            ].map((s) => (
              <div key={s.label} className="flex flex-col gap-1.5">
                <span className="font-display text-[2.2rem] md:text-[2.8rem] text-gold leading-none">
                  {s.value}
                </span>
                <span className="font-sans text-[0.52rem] tracking-[0.3em] uppercase text-text-muted">
                  {s.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom separator */}
      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/[0.08] to-transparent" />
    </section>
  );
}
