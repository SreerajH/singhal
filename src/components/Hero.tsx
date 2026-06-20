"use client";

import { motion, useReducedMotion } from "framer-motion";
import { business } from "@/lib/business";

export default function Hero() {
  const reduce = useReducedMotion();

  const rise = (delay: number) => ({
    initial: reduce ? { opacity: 0 } : { opacity: 0, y: 12 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <section
      id="top"
      className="on-navy relative overflow-hidden bg-navy text-paper"
    >
      {/* Quiet depth: a soft navy-soft glow, no blobs, no gradients-as-decoration */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-70"
        style={{
          background:
            "radial-gradient(120% 90% at 82% 12%, rgba(31,58,85,0.85) 0%, rgba(22,41,61,0) 60%)",
        }}
      />
      <div className="container-page relative py-20 sm:py-28 lg:py-32">
        <div className="max-w-[780px]">
          <motion.p {...rise(0)} className="credentials mb-7">
            Spine and fracture care in Rohini, Delhi
          </motion.p>

          <motion.h1
            {...rise(0.08)}
            className="font-display text-balance text-4xl font-medium leading-[1.06] text-paper sm:text-5xl lg:text-6xl"
          >
            A second opinion before you agree to surgery.
          </motion.h1>

          <motion.p
            {...rise(0.16)}
            className="mt-7 max-w-[620px] text-pretty text-lg text-paper/80 sm:text-xl"
          >
            Dr. Raj Kumar has spent decades treating spine problems and
            fractures. He listens first, explains clearly, and operates only
            when it is truly needed.
          </motion.p>

          <motion.div
            {...rise(0.24)}
            className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <a
              href={business.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-scrub"
            >
              Book a consultation
            </a>
            <a href={`tel:${business.primaryTel}`} className="btn-outline-light">
              Call the clinic
            </a>
          </motion.div>

          <motion.div
            {...rise(0.32)}
            className="mt-10 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-white/12 pt-6 text-sm text-paper/65"
          >
            <span className="font-medium text-paper/80">
              {business.hours.days}
            </span>
            <span aria-hidden className="text-paper/30">
              ·
            </span>
            <span>{business.hours.shifts[0]}</span>
            <span aria-hidden className="text-paper/30">
              and
            </span>
            <span>{business.hours.shifts[1]}</span>
            <span aria-hidden className="text-paper/30">
              ·
            </span>
            <span>{business.hours.closed}</span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
