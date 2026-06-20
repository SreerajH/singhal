import Reveal from "@/components/Reveal";
import { business } from "@/lib/business";

const MAP_SRC =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7167148.320916892!2d67.26567339744233!3d28.702083999999992!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d03d355d8868d%3A0x8d792dda55ead7aa!2sSinghal%20Spine%20%26%20Fracture%20Centre!5e0!3m2!1sen!2sin!4v1781957507401!5m2!1sen!2sin";

export default function Visit() {
  return (
    <section id="visit" className="bg-surface py-20 sm:py-24">
      <div className="container-page">
        <Reveal>
          <p className="eyebrow text-scrub">Visit the clinic</p>
          <h2 className="mt-4 font-display text-3xl font-medium leading-[1.15] text-navy sm:text-4xl">
            Rohini, Sector 7A. Two daily shifts, six days a week.
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-10 lg:grid-cols-2 lg:gap-14">
          <Reveal className="order-2 lg:order-1">
            <div className="space-y-8">
              <div>
                <h3 className="credentials text-navy/45">Address</h3>
                <address className="mt-3 not-italic text-lg leading-relaxed text-ink/85">
                  {business.address.line1},<br />
                  {business.address.line2},<br />
                  {business.address.city} {business.address.postalCode}
                </address>
                <a
                  href={business.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline-ink mt-5 !min-h-[46px] !px-5 !py-2.5 text-[0.95rem]"
                >
                  Get directions
                </a>
              </div>

              <div className="border-t border-hairline pt-7">
                <h3 className="credentials text-navy/45">Hours</h3>
                <dl className="mt-3 space-y-2 text-ink/85">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                    <dt className="font-semibold text-navy">
                      {business.hours.days}
                    </dt>
                    <dd className="text-right">
                      {business.hours.shifts[0]}
                      <span className="mx-1.5 text-ink/35">&middot;</span>
                      {business.hours.shifts[1]}
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-6">
                    <dt className="font-semibold text-navy">Sunday</dt>
                    <dd className="text-ink/60">Closed</dd>
                  </div>
                </dl>
                <p className="mt-3 text-sm text-ink/55">
                  Two shifts, a morning and an evening. If the timing is
                  unclear, a quick call confirms when the doctor is in.
                </p>
              </div>

              <div className="border-t border-hairline pt-7">
                <h3 className="credentials text-navy/45">Phone</h3>
                <ul className="mt-3 space-y-2">
                  {business.phones.map((p) => (
                    <li key={p.tel}>
                      <a
                        href={`tel:${p.tel}`}
                        className="inline-flex items-baseline gap-2 text-lg text-navy transition-colors hover:text-scrub"
                      >
                        {p.label}
                        {p.mobile && (
                          <span className="text-xs font-medium uppercase tracking-wider text-ink/45">
                            Mobile / WhatsApp
                          </span>
                        )}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* The people who look after you — a small, warm touch (§ care team) */}
              <div className="border-t border-hairline pt-7">
                <h3 className="credentials text-navy/45">
                  The people who look after you
                </h3>
                <p className="mt-3 text-pretty text-ink/75">
                  Patients often mention our senior caretaking staff,{" "}
                  {business.caretaker}, for the calm, patient care given to
                  everyone who walks in.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal className="order-1 lg:order-2" delay={0.08}>
            <div className="overflow-hidden rounded-lg border border-hairline shadow-sm">
              <iframe
                src={MAP_SRC}
                title={`Map to ${business.name}`}
                width="100%"
                height="460"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="block h-[340px] w-full sm:h-[460px]"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
