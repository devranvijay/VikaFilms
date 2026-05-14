"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

interface SplitTextProps {
  text: string;
  type?: "chars" | "words";
  stagger?: number;
  delay?: number;
  className?: string;
}

export default function SplitText({
  text,
  type = "chars",
  stagger = 0.06,
  delay = 0,
  className = "",
}: SplitTextProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const elements = containerRef.current.children;
    
    gsap.fromTo(
      elements,
      { y: "100%", opacity: 0 },
      {
        y: "0%",
        opacity: 1,
        duration: 0.8,
        stagger: stagger,
        delay: delay,
        ease: "power3.out",
      }
    );
  }, [stagger, delay]);

  const items = type === "chars" ? text.split("") : text.split(" ");

  return (
    <div
      ref={containerRef}
      className={`inline-flex flex-wrap overflow-hidden ${className}`}
    >
      {items.map((item, index) => (
        <span
          key={index}
          className="inline-block translate-y-full opacity-0"
          style={{ whiteSpace: item === " " ? "pre" : "normal" }}
        >
          {item}
          {type === "words" && index < items.length - 1 && "\u00A0"}
        </span>
      ))}
    </div>
  );
}
