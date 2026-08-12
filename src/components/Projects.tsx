import { projects, site } from "../data/site";
import Reveal from "./Reveal";
import { ArrowIcon, GithubIcon } from "./icons";

export default function Projects() {
  return (
    <section id="projects" className="border-t border-hairline py-20 md:py-28">
      <div className="wrap">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="kicker mb-4">Off the clock</p>
              <h2 className="max-w-2xl font-serif text-3xl font-medium leading-tight text-ink md:text-4xl">
                Things I have been building on my own, mostly with LLMs and agents.
              </h2>
            </div>
            <a
              href={site.github}
              target="_blank"
              rel="noreferrer"
              className="link-underline text-sm font-medium"
            >
              All repositories on GitHub
              <ArrowIcon className="h-4 w-4" />
            </a>
          </div>
        </Reveal>

        <p className="mt-4 max-w-2xl text-sm text-body">
          These are personal projects, not production systems. I am putting them here because they are
          where I have been learning how LLMs, RAG and agents behave once you move past the demo.
        </p>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {projects.map((project, i) => (
            <Reveal key={project.name} delay={(i % 2) * 0.06}>
              <a
                href={project.repo}
                target="_blank"
                rel="noreferrer"
                className="group flex h-full flex-col rounded-2xl border border-hairline bg-panel p-6 transition-colors hover:border-ink"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="rounded-md bg-accent-soft px-2 py-0.5 font-mono text-[11px] uppercase tracking-wide text-accent">
                      {project.kind}
                    </span>
                    <span className="text-xs text-muted">{project.status}</span>
                  </div>
                  <GithubIcon className="h-5 w-5 text-muted transition-colors group-hover:text-ink" />
                </div>

                <h3 className="mt-4 text-xl font-semibold text-ink">{project.name}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-body">{project.blurb}</p>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span key={tech} className="rounded border border-hairline px-2 py-0.5 font-mono text-[11px] text-muted">
                      {tech}
                    </span>
                  ))}
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
