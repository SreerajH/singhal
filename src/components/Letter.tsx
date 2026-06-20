"use client";

import { motion, useReducedMotion } from "framer-motion";
import { business, letter } from "@/lib/business";

// The signature element: a "Letter from the doctor" as the centre of the page.
// Navy panel, brass pull-quote mark, the passage in the serif display face,
// a thin brass rule that draws in once beneath it. Spend the restraint budget
// here, nothing else competes (§ signature).
export default function Letter() {
  const reduce = useReducedMotion();

  return (
    <section id="doctor" className="on-navy bg-paper py-20 sm:py-28">
      <div className="container-page" style={{ ["--max-w" as string]: "900px" }}>
        <motion.figure
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 14 }}
          whileInView={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-lg bg-navy px-7 py-14 text-paper sm:px-14 sm:py-16 lg:px-20 lg:py-20"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-70"
            style={{
              background:
                "radial-gradient(110% 80% at 88% 8%, rgba(31,58,85,0.9) 0%, rgba(22,41,61,0) 58%)",
            }}
          />

          <div className="relative">
            <span
              aria-hidden
              className="font-display block select-none text-[5.5rem] leading-[0.6] text-brass sm:text-[7rem]"
            >
              &ldquo;
            </span>

            <blockquote className="mt-2 max-w-[640px]">
              {letter.body.map((line, i) => (
                <motion.p
                  key={i}
                  initial={reduce ? { opacity: 0 } : { opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{
                    duration: 0.7,
                    delay: 0.15 + i * 0.12,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="font-display text-2xl font-normal leading-[1.5] text-paper/95 sm:text-3xl sm:leading-[1.45]"
                >
                  {line}
                </motion.p>
              ))}
            </blockquote>

            {/* The thin brass rule that draws in once */}
            <motion.div
              aria-hidden
              className="mt-10 h-px origin-left bg-brass/80"
              initial={reduce ? { scaleX: 1 } : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.9, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
              style={{ maxWidth: "120px" }}
            />

            <figcaption className="mt-7">
              <p className="font-display text-xl text-paper sm:text-2xl">
                {business.doctor}
              </p>
              <p className="credentials mt-2">{business.credentialsLine}</p>
            </figcaption>
          </div>
        </motion.figure>
      </div>
    </section>
  );
}
