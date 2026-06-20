import Reveal from "@/components/Reveal";
import { business } from "@/lib/business";

// Calm navy band, reasserting the second-opinion promise (§8).
export default function FinalCTA() {
  return (
    <section className="on-navy bg-navy py-20 text-paper sm:py-24">
      <div
        className="container-page text-center"
        style={{ ["--max-w" as string]: "720px" }}
      >
        <Reveal>
          <p className="credentials mb-6">Not sure you need surgery?</p>
          <h2 className="text-balance font-display text-3xl font-medium leading-[1.15] text-paper sm:text-[2.7rem]">
            Talk to Dr. Raj Kumar first.
          </h2>
          <p className="mx-auto mt-5 max-w-[540px] text-pretty text-lg text-paper/75">
            A calm, considered second opinion before you agree to an operation.
            If conservative treatment can help, that is where we will start.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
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
          </div>
        </Reveal>
      </div>
    </section>
  );
}
