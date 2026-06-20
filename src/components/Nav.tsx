"use client";

import { useEffect, useState } from "react";
import { business, nav } from "@/lib/business";

// Quiet sticky nav. On scroll it gains a thin hairline, nothing more (§1).
export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 bg-paper/90 backdrop-blur-sm transition-colors duration-300 ${
        scrolled ? "border-b border-hairline" : "border-b border-transparent"
      }`}
    >
      <nav
        className="container-page flex h-[68px] items-center justify-between gap-4"
        aria-label="Primary"
      >
        <a
          href="#top"
          className="font-display text-[1.02rem] font-medium leading-tight text-navy sm:text-[1.12rem]"
        >
          Singhal Spine <span className="text-brass">&amp;</span> Fracture Centre
        </a>

        <div className="hidden items-center gap-8 md:flex">
          <ul className="flex items-center gap-7">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="text-[0.95rem] font-medium text-ink/75 transition-colors hover:text-navy"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={business.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-scrub !min-h-[44px] !px-5 !py-2.5 text-[0.95rem]"
          >
            Book a consultation
          </a>
        </div>

        {/* Mobile: a single clear action, no hamburger needed on a one-pager */}
        <a
          href={business.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-scrub !min-h-[44px] !px-4 !py-2.5 text-[0.9rem] md:hidden"
        >
          Book
        </a>
      </nav>
    </header>
  );
}
