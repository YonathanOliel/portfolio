import { impact } from "../data/site";
import Reveal from "./Reveal";

export default function Impact() {
  return (
    <section className="border-t border-hairline bg-ink py-16 text-paper md:py-20">
      <div className="wrap">
        <Reveal>
          <p className="mb-10 font-mono text-xs uppercase tracking-[0.18em] text-paper/60">
            Numbers from the platform, all from real work
          </p>
        </Reveal>
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {impact.map((m, i) => (
            <Reveal key={m.label} delay={i * 0.06}>
              <div>
                <div className="font-serif text-5xl font-medium text-paper">{m.value}</div>
                <p className="mt-3 text-sm leading-relaxed text-paper/70">{m.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
