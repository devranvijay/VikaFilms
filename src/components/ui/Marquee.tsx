"use client";

export default function Marquee() {
  const items = [
    "Wedding Films", "·", "Event Coverage", "·",
    "Commercial Reels", "·", "VIKA FILMS", "·",
  ];
  const content = [...items, ...items];

  return (
    <div className="w-full overflow-hidden relative py-4
      bg-[#0d0c0c] border-y border-white/[0.06]">

      {/* Fade edges */}
      <div className="absolute inset-y-0 left-0 w-20
        bg-gradient-to-r from-[#0d0c0c] to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-20
        bg-gradient-to-l from-[#0d0c0c] to-transparent z-10 pointer-events-none" />

      <div className="flex animate-marquee whitespace-nowrap">
        {content.map((text, i) => (
          <span
            key={i}
            className={`font-sans font-medium text-[0.55rem] tracking-[0.35em] uppercase mx-7 ${
              text === "·" ? "text-gold/50 text-[0.4rem]" : "text-text-dim"
            }`}
          >
            {text}
          </span>
        ))}
      </div>
    </div>
  );
}
