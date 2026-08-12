import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { caseStudies, type CaseStudy } from "../data/site";
import ArchitectureDiagram from "./ArchitectureDiagram";
import Reveal from "./Reveal";
import { ArrowIcon } from "./icons";

function Detail({ study }: { study: CaseStudy }) {
  return (
    <div className="grid gap-10 pt-8 md:grid-cols-2 md:gap-12">
      <div className="space-y-6">
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wide text-accent">The challenge</h4>
          <p className="mt-2 leading-relaxed text-body">{study.challenge}</p>
        </div>
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wide text-accent">My role</h4>
          <p className="mt-2 leading-relaxed text-body">{study.role}</p>
        </div>
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wide text-accent">The solution</h4>
          <p className="mt-2 leading-relaxed text-body">{study.solution}</p>
        </div>
      </div>

      <div className="space-y-6">
        <ArchitectureDiagram kind={study.diagram} />

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wide text-accent">The decision behind it</h4>
          <p className="mt-2 leading-relaxed text-body">{study.decision}</p>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wide text-accent">What changed</h4>
          <ul className="mt-2 space-y-2">
            {study.impact.map((line) => (
              <li key={line} className="flex gap-2 leading-relaxed text-body">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                {line}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-wrap gap-2">
          {study.stack.map((tech) => (
            <span key={tech} className="rounded-md bg-accent-soft px-2.5 py-1 font-mono text-xs text-accent">
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function CaseItem({ study, index, defaultOpen }: { study: CaseStudy; index: number; defaultOpen: boolean }) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="border-t border-hairline py-8 first:border-t-0 md:py-10">
      <button
        onClick={() => setOpen((v) => !v)}
        className="group flex w-full items-start justify-between gap-6 text-left"
        aria-expanded={open}
      >
        <div>
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <span className="font-mono text-xs text-muted">{String(index + 1).padStart(2, "0")}</span>
            {study.tags.map((tag) => (
              <span key={tag} className="rounded-full border border-hairline px-2.5 py-0.5 text-xs text-muted">
                {tag}
              </span>
            ))}
          </div>
          <h3 className="font-serif text-2xl font-medium leading-snug text-ink md:text-3xl">{study.title}</h3>
          <p className="mt-2 text-body">{study.oneLiner}</p>
        </div>
        <span
          className={`mt-2 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-hairline transition-all group-hover:border-ink ${
            open ? "rotate-90 bg-ink text-paper" : "text-ink"
          }`}
        >
          <ArrowIcon className="h-4 w-4" />
        </span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <Detail study={study} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Work() {
  return (
    <section id="work" className="border-t border-hairline py-20 md:py-28">
      <div className="wrap">
        <Reveal>
          <p className="kicker mb-4">Selected work</p>
          <h2 className="max-w-2xl font-serif text-3xl font-medium leading-tight text-ink md:text-4xl">
            Three problems I owned on the data platform, from the messy start to what actually changed.
          </h2>
        </Reveal>

        <div className="mt-14">
          {caseStudies.map((study, i) => (
            <CaseItem key={study.id} study={study} index={i} defaultOpen={i === 0} />
          ))}
        </div>
      </div>
    </section>
  );
}
