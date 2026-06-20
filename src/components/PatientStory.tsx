import Reveal from "@/components/Reveal";
import { business, story } from "@/lib/business";

// ONE featured, paraphrased patient story (§6), set like a short journal
// excerpt in the doctor's serif. No invented name or photo. A quiet Google
// link is enough; one deep story does more than a wall of star ratings.
export default function PatientStory() {
  return (
    <section className="bg-paper py-20 sm:py-24">
      <div className="container-page" style={{ ["--max-w" as string]: "820px" }}>
        <Reveal>
          <p className="eyebrow text-scrub">A patient&apos;s experience</p>
        </Reveal>

        <Reveal delay={0.08}>
          <blockquote className="mt-7">
            <p className="font-display text-2xl font-normal italic leading-[1.5] text-navy sm:text-[1.9rem] sm:leading-[1.45]">
              {story.excerpt}
            </p>
          </blockquote>
        </Reveal>

        <Reveal delay={0.14}>
          <div className="mt-8 flex flex-col gap-4 border-t border-hairline pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-ink/55">{story.attribution}</p>
            <a
              href={business.reviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-scrub transition-colors hover:text-scrub-deep"
            >
              Read reviews on Google
              <span aria-hidden>&rarr;</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
