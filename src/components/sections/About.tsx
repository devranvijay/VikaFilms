import Image from "next/image";
import RevealOnScroll from "@/components/ui/RevealOnScroll";

const stats = [
  { value: "200+", label: "Films Delivered" },
  { value: "8",    label: "Years of Craft"  },
  { value: "40+",  label: "Cities Covered"  },
  { value: "100%", label: "Client Return"   },
];

const STUDIO_IMAGE = "https://images.unsplash.com/photo-1500705479396-0e1d0bee4076?auto=format&fit=crop&w=1200&q=80";
const CINEMA_IMAGE = "https://images.unsplash.com/photo-1759417501248-0aa9489dab3f?auto=format&fit=crop&w=1200&q=80";

export default function About() {
  return (
    <section id="about" className="bg-[#0d0c0c] w-full py-24 md:py-32 overflow-hidden">
      <div className="px-8 md:px-14 lg:px-20">

        {/* Stats + label row */}
        <RevealOnScroll>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-8
            pb-12 md:pb-14 border-b border-white/[0.07]">
            <p className="font-sans text-[0.58rem] tracking-[0.42em] uppercase text-text-muted">
              About the Studio
            </p>
            <div className="flex items-center gap-10 md:gap-16 flex-wrap">
              {stats.map((s) => (
                <div key={s.label} className="flex flex-col gap-1">
                  <span className="font-display text-2xl md:text-[1.9rem] text-gold leading-none">
                    {s.value}
                  </span>
                  <span className="font-sans text-[0.52rem] tracking-[0.25em] uppercase text-text-muted">
                    {s.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </RevealOnScroll>

        {/* Main content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-28 pt-16">

          {/* Left — headline + copy */}
          <RevealOnScroll delay={0.1}>
            <div className="flex flex-col gap-10">
              <h2 className="font-display font-light text-4xl md:text-5xl lg:text-[3.6rem]
                leading-[1.06] tracking-[-0.02em] text-text">
                We don&apos;t shoot<br />videos. We{" "}
                <span className="font-accent italic text-gradient-gold">craft</span>
                <br />legacies.
              </h2>
              <div className="space-y-5 font-sans text-[0.95rem] leading-[1.8] text-text-muted">
                <p>
                  Founded in Mumbai in 2019, VIKA FILMS emerged from a singular
                  obsession — to treat every real-life moment with the reverence
                  of a motion picture. We are cinematographers, colorists, and
                  sound designers united by belief.
                </p>
                <p>
                  From rain-swept wedding mandaps to high-stakes global brand
                  launches, we arrive with an obsessive eye for light,
                  composition, and narrative. The result is not footage —
                  it&apos;s a film you&apos;ll watch for decades.
                </p>
              </div>
              <a
                href="#contact"
                className="inline-flex items-center gap-3 font-sans font-medium
                  text-[0.62rem] tracking-[0.2em] uppercase
                  border border-white/[0.18] text-text px-6 py-3.5 w-fit
                  hover:bg-white hover:border-white hover:text-black
                  transition-all duration-300"
              >
                Start Your Project
                <span>→</span>
              </a>
            </div>
          </RevealOnScroll>

          {/* Right — photo pair */}
          <RevealOnScroll delay={0.2}>
            <div className="flex flex-col gap-3 h-full">
              {/* Main tall image */}
              <div className="relative w-full aspect-[4/3] overflow-hidden">
                <Image
                  src={STUDIO_IMAGE}
                  alt="Videographer on location"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover grayscale brightness-75"
                />
                {/* Subtle overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0d0c0c]/60 to-transparent" />
              </div>

              {/* Two smaller images side by side */}
              <div className="grid grid-cols-2 gap-3">
                <div className="relative aspect-square overflow-hidden">
                  <Image
                    src={CINEMA_IMAGE}
                    alt="Cinema camera on set"
                    fill
                    sizes="25vw"
                    className="object-cover grayscale brightness-50"
                  />
                  <div className="absolute inset-0 bg-black/30" />
                </div>
                {/* Text card */}
                <div className="aspect-square border border-white/[0.07] flex flex-col justify-between p-5">
                  <span className="font-sans text-[0.52rem] tracking-[0.28em] uppercase text-text-dim">
                    Est. 2019
                  </span>
                  <div>
                    <span className="font-display text-[2.4rem] text-gold leading-none block mb-1">8</span>
                    <span className="font-sans text-[0.52rem] tracking-[0.22em] uppercase text-text-muted">
                      Years of<br />Cinema
                    </span>
                  </div>
                  <span className="font-sans text-[0.52rem] tracking-[0.28em] uppercase text-text-dim">
                    Mumbai · India
                  </span>
                </div>
              </div>
            </div>
          </RevealOnScroll>

        </div>

        {/* Large background wordmark */}
        <div
          className="mt-16 relative overflow-hidden h-[8vw] min-h-[40px] select-none pointer-events-none"
          aria-hidden
        >
          <span className="absolute bottom-0 right-0 font-display font-light
            text-[10vw] text-white/[0.025] whitespace-nowrap leading-none translate-x-[2%]">
            VIKA FILMS
          </span>
        </div>

      </div>
    </section>
  );
}
