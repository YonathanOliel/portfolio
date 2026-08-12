import { roleFamilies, rolesIntro } from "../data/site";
import Reveal from "./Reveal";

export default function Roles() {
  return (
    <section id="roles" className="border-t border-hairline py-20 md:py-28">
      <div className="wrap">
        <Reveal>
          <p className="kicker mb-4">Where I fit</p>
          <h2 className="max-w-2xl font-serif text-3xl font-medium leading-tight text-ink md:text-4xl">
            One background, a few directions it maps to.
          </h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-body">{rolesIntro}</p>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {roleFamilies.map((role, i) => (
            <Reveal key={role.family} delay={(i % 2) * 0.06}>
              <div className="flex h-full flex-col rounded-2xl border border-hairline bg-panel p-6 md:p-7">
                <h3 className="text-lg font-semibold text-ink">{role.family}</h3>
                <p className="mt-2 text-sm leading-relaxed text-body">{role.note}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {role.titles.map((title) => (
                    <li
                      key={title}
                      className="rounded-full border border-hairline px-3 py-1 text-sm text-body"
                    >
                      {title}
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
