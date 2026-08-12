import { interests } from "../data/site";
import Reveal from "./Reveal";

export default function Interests() {
  return (
    <section className="border-t border-hairline py-20 md:py-28">
      <div className="wrap grid gap-12 md:grid-cols-12 md:gap-16">
        <div className="md:col-span-4">
          <Reveal>
            <p className="kicker mb-4">Beyond the platform</p>
            <h2 className="font-serif text-3xl font-medium leading-tight text-ink md:text-4xl">
              A few things I care about when nobody is assigning them to me.
            </h2>
          </Reveal>
        </div>

        <div className="md:col-span-8">
          <div className="grid gap-px overflow-hidden rounded-2xl border border-hairline bg-hairline">
            {interests.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.05}>
                <div className="bg-panel px-6 py-7 md:px-8">
                  <h3 className="text-lg font-semibold text-ink">{item.title}</h3>
                  <p className="mt-2 leading-relaxed text-body">{item.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
