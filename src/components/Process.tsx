import Reveal from "@/components/Reveal";
import { consultation } from "@/lib/business";

// The consultation, step by step (§4). A real numbered sequence, justified
// because it encodes the true 15 to 20 minute case-history process.
// Editorial numbered list with serif numerals, not icon cards.
export default function Process() {
  return (
    <section className="bg-paper py-20 sm:py-24">
      <div className="container-page">
        <Reveal>
          <p className="eyebrow text-scrub">The consultation</p>
          <h2 className="mt-4 max-w-[620px] font-display text-3xl font-medium leading-[1.15] text-navy sm:text-4xl">
            How a visit actually goes, step by step.
          </h2>
        </Reveal>

        <ol className="mt-14 max-w-[860px]">
          {consultation.map((step, i) => (
            <Reveal as="li" key={step.n} delay={i * 0.06}>
              <div
                className={`grid grid-cols-[auto,1fr] gap-x-6 gap-y-1 py-7 sm:gap-x-10 ${
                  i !== 0 ? "border-t border-hairline" : ""
                }`}
              >
                <span
                  aria-hidden
                  className="font-display text-3xl font-normal leading-none text-brass sm:text-4xl"
                >
                  {step.n}
                </span>
                <div>
                  <h3 className="font-display text-xl text-navy sm:text-2xl">
                    {step.title}
                  </h3>
                  <p className="mt-2 max-w-[560px] text-pretty text-ink/75">
                    {step.body}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
