import Link from "next/link";
import { SITE } from "@/lib/constants";

const colLinks = [
  {
    heading: "Navigate",
    links: [
      { label: "About",    href: "#about"    },
      { label: "Work",     href: "#portfolio" },
      { label: "Services", href: "#services"  },
      { label: "Process",  href: "#process"   },
    ],
  },
  {
    heading: "Services",
    links: [
      { label: "Wedding Films",    href: "#services" },
      { label: "Event Coverage",   href: "#services" },
      { label: "Commercial Reels", href: "#services" },
      { label: "Book a Film",      href: "#contact"  },
    ],
  },
  {
    heading: "Connect",
    links: [
      { label: "Instagram",  href: SITE.instagram                                         },
      { label: "WhatsApp",   href: `https://wa.me/${SITE.whatsapp}`                       },
      { label: "Email",      href: `mailto:${SITE.email}`                                 },
      { label: "Book a Film",href: "#contact"                                             },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="w-full bg-[#080808] border-t border-white/[0.07] relative overflow-hidden">

      {/* Background wordmark */}
      <div
        className="absolute bottom-0 right-0 font-display font-light text-[16vw]
          text-white/[0.015] whitespace-nowrap select-none pointer-events-none
          leading-none translate-y-[15%] translate-x-[4%]"
        aria-hidden
      >
        VIKA FILMS
      </div>

      <div className="px-8 md:px-14 lg:px-20 pt-16 md:pt-20 pb-10 relative z-10">

        {/* Top — brand + columns */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 pb-14 border-b border-white/[0.07]">

          {/* Brand */}
          <div className="md:col-span-1">
            <Link
              href="/"
              className="font-display text-[0.85rem] tracking-[0.3em] text-text block mb-4"
            >
              VIKA <span className="text-gold">F</span>ILMS
            </Link>
            <p className="font-accent italic text-sm text-text-muted leading-relaxed max-w-[200px]">
              &ldquo;{SITE.tagline}&rdquo;
            </p>
          </div>

          {/* Link columns */}
          {colLinks.map((col) => (
            <div key={col.heading}>
              <p className="font-sans text-[0.55rem] font-semibold tracking-[0.28em] uppercase
                text-text-dim mb-6">
                {col.heading}
              </p>
              <ul className="flex flex-col gap-3.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target={link.href.startsWith("http") ? "_blank" : undefined}
                      rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="font-sans text-[0.8rem] text-text-muted hover:text-text
                        transition-colors duration-200"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-8">
          <p className="font-sans text-[0.58rem] text-text-dim tracking-[0.28em] uppercase">
            &copy; {new Date().getFullYear()} {SITE.name}. All rights reserved.
          </p>
          <p className="font-sans text-[0.58rem] text-text-dim tracking-wider">
            {SITE.owner} &nbsp;·&nbsp; {SITE.email}
          </p>
        </div>

      </div>
    </footer>
  );
}
