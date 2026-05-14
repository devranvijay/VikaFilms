"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { usePathname } from "next/navigation";

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const cursorDotRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const cursor = cursorRef.current;
    const dot = cursorDotRef.current;
    const text = textRef.current;

    if (!cursor || !dot || !text) return;

    // QuickTo for smooth performance
    const xToCursor = gsap.quickTo(cursor, "x", {
      duration: 0.15,
      ease: "power3",
    });
    const yToCursor = gsap.quickTo(cursor, "y", {
      duration: 0.15,
      ease: "power3",
    });

    const moveCursor = (e: MouseEvent) => {
      // Dot moves instantly
      gsap.set(dot, { x: e.clientX, y: e.clientY });
      // Ring follows smoothly
      xToCursor(e.clientX);
      yToCursor(e.clientY);
    };

    window.addEventListener("mousemove", moveCursor);

    const handleHoverElements = () => {
      const hoverables = document.querySelectorAll(
        "a, button, .cursor-hover, input, textarea"
      );
      const playables = document.querySelectorAll(".cursor-play");
      const viewables = document.querySelectorAll(".cursor-view");

      hoverables.forEach((el) => {
        const handleMouseEnter = () => {
          gsap.to(cursor, {
            scale: 2,
            backgroundColor: "transparent",
            borderColor: "var(--gold)",
            mixBlendMode: "difference",
            duration: 0.3,
          });
        };
        const handleMouseLeave = () => {
          gsap.to(cursor, {
            scale: 1,
            backgroundColor: "transparent",
            borderColor: "rgba(240, 236, 227, 0.4)",
            mixBlendMode: "normal",
            duration: 0.3,
          });
        };
        el.addEventListener("mouseenter", handleMouseEnter);
        el.addEventListener("mouseleave", handleMouseLeave);
      });

      const handleMediaEnter = (label: string) => () => {
        gsap.to(cursor, {
          scale: 3,
          backgroundColor: "var(--gold)",
          borderColor: "var(--gold)",
          mixBlendMode: "normal",
          duration: 0.3,
        });
        if (text) {
          text.innerText = label;
          gsap.to(text, { opacity: 1, duration: 0.2 });
        }
      };

      const handleMediaLeave = () => {
        gsap.to(cursor, {
          scale: 1,
          backgroundColor: "transparent",
          borderColor: "rgba(240, 236, 227, 0.4)",
          mixBlendMode: "normal",
          duration: 0.3,
        });
        if (text) {
          gsap.to(text, { opacity: 0, duration: 0.2, onComplete: () => { text.innerText = ""; } });
        }
      };

      playables.forEach((el) => {
        el.addEventListener("mouseenter", handleMediaEnter("PLAY"));
        el.addEventListener("mouseleave", handleMediaLeave);
      });

      viewables.forEach((el) => {
        el.addEventListener("mouseenter", handleMediaEnter("VIEW"));
        el.addEventListener("mouseleave", handleMediaLeave);
      });
    };

    // Re-bind on path changes or a short timeout to ensure DOM is ready
    setTimeout(handleHoverElements, 500);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
    };
  }, [pathname]);

  return (
    <>
      <div
        ref={cursorDotRef}
        className="fixed top-0 left-0 w-2 h-2 bg-text rounded-full pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2 mix-blend-difference"
      />
      <div
        ref={cursorRef}
        className="fixed top-0 left-0 w-10 h-10 border border-text/40 rounded-full pointer-events-none z-[9998] -translate-x-1/2 -translate-y-1/2 flex items-center justify-center transition-colors"
      >
        <span
          ref={textRef}
          className="text-black font-sans font-medium text-[6px] tracking-widest opacity-0 uppercase"
        ></span>
      </div>
    </>
  );
}
