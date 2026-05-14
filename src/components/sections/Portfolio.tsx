"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { PORTFOLIO } from "@/lib/constants";
import VideoModal from "@/components/ui/VideoModal";

const filters = ["All", "Wedding", "Event", "Commercial"];


const sizeMap: Record<string, string> = {
  large:  "md:col-span-2 aspect-[16/10]",
  tall:   "md:col-span-1 aspect-[3/4]",
  medium: "md:col-span-1 aspect-square",
};

export default function Portfolio() {
  const [activeFilter,   setActiveFilter]   = useState("All");
  const [modalOpen,      setModalOpen]      = useState(false);
  const [selectedVideo,  setSelectedVideo]  = useState("");

  const filtered = PORTFOLIO.filter(
    (item) => activeFilter === "All" || item.category === activeFilter.toUpperCase()
  );

  const openModal = (type: string) => {
    if (type === "video") {
      setSelectedVideo("https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1");
      setModalOpen(true);
    }
  };

  return (
    <section id="portfolio" className="bg-[#080808] w-full pt-24 md:pt-32 pb-0">

      {/* Header */}
      <div className="px-8 md:px-14 lg:px-20 mb-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-8 border-b border-white/[0.07]">

          <div>
            <p className="font-sans text-[0.58rem] tracking-[0.42em] uppercase text-text-muted mb-4">
              Selected Works
            </p>
            <h2 className="font-display font-light text-5xl md:text-6xl lg:text-7xl text-text
              tracking-[-0.025em] leading-[0.88]">
              The Work
            </h2>
          </div>

          {/* Filter tabs */}
          <div className="flex items-center gap-8">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`relative font-sans text-[0.6rem] font-medium tracking-[0.22em] uppercase
                  pb-2.5 transition-colors duration-200 ${
                  activeFilter === filter ? "text-text" : "text-text-muted hover:text-text"
                }`}
              >
                {filter}
                {activeFilter === filter && (
                  <motion.div
                    layoutId="filterLine"
                    className="absolute bottom-0 left-0 w-full h-[1px] bg-gold"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Grid — full bleed */}
      <div className="px-8 md:px-14 lg:px-20">
        <motion.div layout className="grid grid-cols-1 md:grid-cols-3 gap-[2px]">
          <AnimatePresence mode="popLayout">
            {filtered.map((item) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={  { opacity: 0 }}
                transition={{ duration: 0.35 }}
                className={`relative overflow-hidden group cursor-pointer
                  ${sizeMap[item.size] ?? sizeMap.medium}`}
                onClick={() => openModal(item.type)}
              >
                {/* Background image */}
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-cinema group-hover:scale-[1.04]"
                />

                {/* Gradient overlay — always visible at bottom */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />

                {/* Play icon */}
                {item.type === "video" && (
                  <div
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20
                      w-14 h-14 border border-white/25 flex items-center justify-center
                      opacity-0 group-hover:opacity-100 transition-all duration-400
                      group-hover:border-white/50 group-hover:bg-white/5"
                  >
                    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-white ml-0.5">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                )}

                {/* Caption — always visible */}
                <div className="absolute bottom-0 left-0 right-0 p-6 md:p-7 z-20">
                  <div className="flex items-end justify-between gap-4">
                    <div>
                      <h3 className="font-display font-light text-xl md:text-2xl text-text leading-tight mb-1">
                        {item.title}
                      </h3>
                      <span className="font-sans text-[0.52rem] tracking-[0.28em] uppercase text-text-muted">
                        {item.location}
                      </span>
                    </div>
                    <span
                      className="shrink-0 font-sans text-[0.48rem] tracking-[0.22em] uppercase
                        text-gold/70 border border-gold/20 px-2 py-1"
                    >
                      {item.category}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <VideoModal isOpen={modalOpen} onClose={() => setModalOpen(false)} videoUrl={selectedVideo} />
    </section>
  );
}
