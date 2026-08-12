import { capabilities } from "../data/site";
import Reveal from "./Reveal";

export default function Capabilities() {
  return (
    <section id="skills" className="border-t border-hairline py-20 md:py-28">
      <div className="wrap">
        <Reveal>
          <p className="kicker mb-4">What I work with</p>
          <h2 className="max-w-2xl font-serif text-3xl font-medium leading-tight text-ink md:text-4xl">
            Grouped by what it is for, not dumped into one long list.
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-x-12 gap-y-12 md:grid-cols-2">
          {capabilities.map((cap, i) => (
            <Reveal key={cap.group} delay={i * 0.05}>
              <div>
                <div className="flex items-baseline justify-between gap-4 border-b border-ink pb-3">
                  <h3 className="text-lg font-semibold text-ink">{cap.group}</h3>
                  <span className="font-mono text-xs text-muted">0{i + 1}</span>
                </div>
                <p className="mt-3 text-sm text-body">{cap.note}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {cap.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-hairline bg-panel px-3 py-1 text-sm text-body"
                    >
                      {item}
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
