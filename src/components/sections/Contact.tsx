"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { Mail, Phone, MapPin } from "lucide-react";
import { SITE } from "@/lib/constants";
import RevealOnScroll from "@/components/ui/RevealOnScroll";

type FormData = {
  fullName:  string;
  email:     string;
  eventType: string;
  eventDate: string;
  story:     string;
};

const inputCls = `w-full bg-transparent border border-white/[0.1] px-4 py-3.5
  font-sans text-sm text-text placeholder:text-text-muted/40
  focus:outline-none focus:border-gold/50 focus:bg-white/[0.025]
  transition-all duration-200`;

export default function Contact() {
  const [submitting, setSubmitting] = useState(false);
  const [state,      setState]      = useState<"idle" | "success" | "error">("idle");

  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormData>();

  const onSubmit = async (_data: FormData) => {
    setSubmitting(true);
    try {
      await new Promise((r) => setTimeout(r, 1400));
      setState("success");
      reset();
      setTimeout(() => setState("idle"), 5000);
    } catch {
      setState("error");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="bg-[#080808] w-full py-24 md:py-32 border-t border-white/[0.07]">
      <div className="px-8 md:px-14 lg:px-20">

        {/* Header */}
        <RevealOnScroll>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6
            pb-12 md:pb-16 border-b border-white/[0.07]">
            <div>
              <p className="font-sans text-[0.58rem] tracking-[0.42em] uppercase text-text-muted mb-4">
                Book a Film
              </p>
              <h2 className="font-display font-light text-5xl md:text-6xl lg:text-7xl text-text
                tracking-[-0.025em] leading-[0.88]">
                Let&apos;s Build<br />
                <span className="font-accent italic text-gradient-gold">Something</span>
                <br />Timeless.
              </h2>
            </div>
            <blockquote className="max-w-xs border-l border-gold/30 pl-5">
              <p className="font-accent italic text-sm text-text-muted leading-relaxed">
                &ldquo;Every great film starts with a simple conversation.
                Tell us your vision — we&apos;ll bring it to life.&rdquo;
              </p>
            </blockquote>
          </div>
        </RevealOnScroll>

        {/* Two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-28 pt-16">

          {/* Left — contact info */}
          <RevealOnScroll delay={0.1}>
            <div className="flex flex-col gap-8">
              {[
                { icon: Mail,   label: SITE.email,    href: `mailto:${SITE.email}` },
                { icon: Phone,  label: SITE.phone,    href: `tel:${SITE.phone}`    },
                { icon: MapPin, label: SITE.location, href: null                   },
              ].map(({ icon: Icon, label, href }, i) => (
                <div
                  key={i}
                  className={`group flex items-center gap-5 ${href ? "cursor-pointer" : ""}`}
                  {...(href ? { onClick: () => { window.location.href = href; } } : {})}
                >
                  <div className="w-10 h-10 border border-white/[0.1] flex items-center justify-center
                    text-text-muted group-hover:border-gold/40 group-hover:text-gold
                    transition-all duration-300 shrink-0">
                    <Icon size={14} strokeWidth={1.5} />
                  </div>
                  <span className="font-sans text-sm text-text-muted group-hover:text-text transition-colors">
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </RevealOnScroll>

          {/* Right — form */}
          <RevealOnScroll delay={0.2}>
            <div className="border-t border-white/[0.07] pt-10 lg:pt-0 lg:border-t-0">
              <h3 className="font-sans font-semibold text-[0.65rem] tracking-[0.22em] uppercase
                text-text-muted mb-8">
                Send an Enquiry
              </h3>

              <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">

                <div>
                  <input
                    {...register("fullName", { required: "Required" })}
                    type="text"
                    placeholder="Full Name"
                    className={inputCls}
                  />
                  {errors.fullName && (
                    <p className="mt-1.5 font-sans text-[0.58rem] text-red-400 tracking-wide">
                      {errors.fullName.message}
                    </p>
                  )}
                </div>

                <div>
                  <input
                    {...register("email", {
                      required: "Required",
                      pattern: { value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i, message: "Invalid email" },
                    })}
                    type="email"
                    placeholder="Email Address"
                    className={inputCls}
                  />
                  {errors.email && (
                    <p className="mt-1.5 font-sans text-[0.58rem] text-red-400 tracking-wide">
                      {errors.email.message}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <select
                      {...register("eventType", { required: "Required" })}
                      defaultValue=""
                      className={`${inputCls} appearance-none`}
                    >
                      <option value="" disabled className="bg-[#111] text-text-muted">Event Type</option>
                      <option value="Wedding"    className="bg-[#111] text-text">Wedding</option>
                      <option value="Event"      className="bg-[#111] text-text">Corporate / Event</option>
                      <option value="Commercial" className="bg-[#111] text-text">Commercial / Brand</option>
                      <option value="Other"      className="bg-[#111] text-text">Other</option>
                    </select>
                    {errors.eventType && (
                      <p className="mt-1.5 font-sans text-[0.58rem] text-red-400 tracking-wide">
                        {errors.eventType.message}
                      </p>
                    )}
                  </div>

                  <input
                    {...register("eventDate")}
                    type="text"
                    placeholder="Event Date"
                    className={inputCls}
                  />
                </div>

                <div>
                  <textarea
                    {...register("story", { required: "Required" })}
                    rows={4}
                    placeholder="Tell us about your vision..."
                    className={`${inputCls} resize-none`}
                  />
                  {errors.story && (
                    <p className="mt-1.5 font-sans text-[0.58rem] text-red-400 tracking-wide">
                      {errors.story.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="font-sans font-medium text-[0.65rem] tracking-[0.2em] uppercase
                    bg-gold text-black py-4 mt-2
                    hover:bg-gold-light transition-colors duration-300
                    disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {submitting
                    ? "Sending…"
                    : state === "success"
                    ? "Enquiry Sent ✓"
                    : "Send Enquiry →"}
                </button>

                {state === "error" && (
                  <p className="font-sans text-[0.62rem] text-red-400 tracking-wide">
                    Something went wrong. Please try again.
                  </p>
                )}

              </form>
            </div>
          </RevealOnScroll>

        </div>
      </div>
    </section>
  );
}
