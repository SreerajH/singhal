import { business } from "@/lib/business";

export default function Footer() {
  const year = 2026;

  return (
    <footer className="border-t border-hairline bg-paper py-14">
      <div className="container-page">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr,1fr,1fr]">
          <div>
            <p className="font-display text-xl text-navy">
              Singhal Spine <span className="text-brass">&amp;</span> Fracture
              Centre
            </p>
            <p className="mt-2 text-sm text-ink/65">
              {business.doctor}, {business.qualifications}
            </p>
            <p className="text-sm text-ink/65">{business.role}</p>
          </div>

          <div>
            <h3 className="credentials text-navy/45">Find us</h3>
            <address className="mt-3 not-italic text-sm leading-relaxed text-ink/70">
              {business.address.line1},<br />
              {business.address.line2},<br />
              {business.address.city} {business.address.postalCode}
            </address>
            <p className="mt-3 text-sm text-ink/70">
              {business.hours.days}
              <br />
              {business.hours.shifts[0]} and {business.hours.shifts[1]}
              <br />
              {business.hours.closed}
            </p>
          </div>

          <div>
            <h3 className="credentials text-navy/45">Call</h3>
            <ul className="mt-3 space-y-1.5">
              {business.phones.map((p) => (
                <li key={p.tel}>
                  <a
                    href={`tel:${p.tel}`}
                    className="text-sm text-ink/70 transition-colors hover:text-navy"
                  >
                    {p.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-hairline pt-6 text-xs text-ink/50">
          <p>
            &copy; {year} {business.name}. {business.locality}.
          </p>
        </div>
      </div>
    </footer>
  );
}
