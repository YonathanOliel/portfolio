import { alsoWorkedWith, capabilities, foundations } from "../data/site";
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

        <Reveal delay={0.1}>
          <div className="mt-12 flex flex-col gap-4 border-t border-hairline pt-8 sm:flex-row sm:items-start sm:gap-8">
            <h3 className="shrink-0 text-sm font-semibold text-ink sm:w-48">Foundations</h3>
            <ul className="flex flex-wrap gap-x-2 gap-y-1">
              {foundations.map((item, i) => (
                <li key={item} className="font-mono text-sm text-muted">
                  {item}
                  {i < foundations.length - 1 && <span className="ml-2 text-hairline">/</span>}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-8 flex flex-col gap-4 border-t border-hairline pt-8 sm:flex-row sm:items-start sm:gap-8">
            <h3 className="shrink-0 text-sm font-semibold text-ink sm:w-48">Also worked with</h3>
            <ul className="flex flex-wrap gap-x-2 gap-y-1">
              {alsoWorkedWith.map((item, i) => (
                <li key={item} className="font-mono text-sm text-muted">
                  {item}
                  {i < alsoWorkedWith.length - 1 && <span className="ml-2 text-hairline">/</span>}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
