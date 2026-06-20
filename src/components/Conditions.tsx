import Reveal from "@/components/Reveal";
import { conditions } from "@/lib/business";

// Conditions we treat (§5). Grouped, plain language, each with a one-line
// reassurance. Calm editorial layout, no icon-card grid.
export default function Conditions() {
  return (
    <section id="conditions" className="bg-surface py-20 sm:py-24">
      <div className="container-page">
        <Reveal>
          <p className="eyebrow text-scrub">Conditions we treat</p>
          <h2 className="mt-4 max-w-[640px] font-display text-3xl font-medium leading-[1.15] text-navy sm:text-4xl">
            Spine, fractures and the everyday orthopaedics in between.
          </h2>
          <p className="mt-4 max-w-[560px] text-pretty text-ink/75">
            Explained in plain terms, with what you can expect from each. When a
            problem can be managed without surgery, that is where we begin.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-x-12 gap-y-14 lg:grid-cols-3">
          {conditions.map((group, gi) => (
            <Reveal key={group.group} delay={gi * 0.07}>
              <div className="border-t-2 border-navy pt-6">
                <h3 className="font-display text-2xl text-navy">
                  {group.group}
                </h3>
                <p className="mt-2 text-pretty text-[0.97rem] text-ink/70">
                  {group.intro}
                </p>
                <ul className="mt-6 space-y-5">
                  {group.items.map((item) => (
                    <li
                      key={item.name}
                      className="border-t border-hairline pt-4 first:border-t-0 first:pt-0"
                    >
                      <p className="flex items-baseline gap-2 font-semibold text-navy">
                        <span
                          aria-hidden
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-scrub"
                        />
                        {item.name}
                      </p>
                      <p className="mt-1 pl-[14px] text-[0.95rem] text-ink/70">
                        {item.note}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
