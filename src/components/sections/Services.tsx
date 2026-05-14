"use client";

import { SERVICES } from "@/lib/constants";
import RevealOnScroll from "@/components/ui/RevealOnScroll";

const iconMap: Record<string, React.ReactNode> = {
  ring: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
      <circle cx="12" cy="12" r="8" />
      <path d="M12 4v2M12 18v2M4 12h2M18 12h2" />
      <circle cx="12" cy="4" r="1.5" fill="currentColor" />
    </svg>
  ),
  camera: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
      <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" />
      <circle cx="12" cy="13" r="3" />
    </svg>
  ),
  clapperboard: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
      <path d="M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3Z" />
      <path d="m6.2 5.3 3.1 3.9m3.1-5.8 3.1 4" />
      <path d="M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z" />
    </svg>
  ),
};

export default function Services() {
  return (
    <section id="services" className="bg-[#080808] w-full py-24 md:py-32">
      <div className="px-8 md:px-14 lg:px-20">

        {/* Header */}
        <RevealOnScroll>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6
            pb-12 md:pb-16 border-b border-white/[0.07]">
            <div>
              <p className="font-sans text-[0.58rem] tracking-[0.42em] uppercase text-text-muted mb-4">
                What We Do
              </p>
              <h2 className="font-display font-light text-5xl md:text-6xl lg:text-7xl text-text
                tracking-[-0.025em] leading-[0.88]">
                Services
              </h2>
            </div>
            <p className="font-sans text-sm text-text-muted max-w-xs leading-relaxed md:text-right">
              Three disciplines. One unwavering standard of cinematic excellence.
            </p>
          </div>
        </RevealOnScroll>

        {/* Service list */}
        <div>
          {SERVICES.map((service, i) => (
            <RevealOnScroll key={service.id} delay={i * 0.08}>
              <a
                href="#contact"
                className="group flex flex-col md:flex-row md:items-center gap-6 md:gap-12 lg:gap-20
                  py-10 md:py-12 border-b border-white/[0.07]
                  hover:bg-white/[0.016] transition-all duration-400
                  -mx-8 md:-mx-14 lg:-mx-20 px-8 md:px-14 lg:px-20"
              >
                {/* Number */}
                <span className="font-display text-[2.8rem] text-gold/35 group-hover:text-gold
                  transition-colors duration-400 leading-none shrink-0 w-14">
                  {service.id}
                </span>

                {/* Icon */}
                <div className="hidden md:flex w-10 h-10 border border-white/[0.08] items-center justify-center
                  text-text-muted group-hover:border-gold/30 group-hover:text-gold
                  transition-all duration-400 shrink-0">
                  {iconMap[service.icon]}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start md:items-center justify-between gap-4 mb-2">
                    <h3 className="font-display font-light text-3xl md:text-4xl text-text tracking-[-0.01em]">
                      {service.title}
                    </h3>
                    <span className="hidden md:block font-sans text-[0.52rem] tracking-[0.22em] uppercase
                      text-text-dim border border-white/[0.06] px-2.5 py-1 shrink-0">
                      {service.category}
                    </span>
                  </div>
                  <p className="font-sans text-sm text-text-muted leading-relaxed max-w-lg">
                    {service.description}
                  </p>
                </div>

                {/* CTA arrow */}
                <div className="shrink-0 flex items-center gap-3
                  font-sans text-[0.6rem] tracking-[0.22em] uppercase
                  text-text-muted group-hover:text-gold group-hover:gap-5
                  transition-all duration-400">
                  <span>{service.cta}</span>
                  <span className="text-base leading-none">→</span>
                </div>
              </a>
            </RevealOnScroll>
          ))}
        </div>

      </div>
    </section>
  );
}
