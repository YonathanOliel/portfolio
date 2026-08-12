import { about } from "../data/site";
import Reveal from "./Reveal";

export default function About() {
  return (
    <section id="about" className="border-t border-hairline py-20 md:py-28">
      <div className="wrap grid gap-12 md:grid-cols-12 md:gap-16">
        <div className="md:col-span-4">
          <Reveal>
            <p className="kicker mb-4">About</p>
            <h2 className="font-serif text-3xl font-medium leading-tight text-ink md:text-4xl">
              Half the job is the platform. Half of it is the people using the platform.
            </h2>
          </Reveal>
        </div>

        <div className="md:col-span-8">
          <div className="space-y-6 text-lg leading-relaxed text-body">
            {about.paragraphs.map((p, i) => (
              <Reveal key={i} delay={i * 0.05}>
                <p>{p}</p>
              </Reveal>
            ))}
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-3">
            {about.principles.map((pr, i) => (
              <Reveal key={pr.title} delay={0.1 + i * 0.05}>
                <div className="h-full border-t border-ink pt-4">
                  <h3 className="text-base font-semibold text-ink">{pr.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-body">{pr.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
