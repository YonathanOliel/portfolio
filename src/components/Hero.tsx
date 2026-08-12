import { motion } from "framer-motion";
import { hero, site } from "../data/site";
import { ArrowIcon, DownloadIcon, GithubIcon, LinkedinIcon } from "./icons";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28">
      {/* A single soft field of color, low key, no gradients fighting for attention. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-[-10%] h-[38rem] w-[38rem] rounded-full bg-accent-soft blur-3xl opacity-70"
      />

      <div className="wrap relative">
        <motion.p
          className="kicker mb-6"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {site.role} · {site.location}
        </motion.p>

        <motion.h1
          className="max-w-4xl font-serif text-4xl font-medium leading-[1.08] text-ink sm:text-5xl md:text-6xl"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.05 }}
        >
          {hero.headline}
        </motion.h1>

        <motion.p
          className="mt-7 max-w-2xl text-lg leading-relaxed text-body"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          {hero.sub}
        </motion.p>

        <motion.div
          className="mt-9 flex flex-wrap items-center gap-3"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
        >
          <a
            href="#work"
            className="group inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm text-paper transition-opacity hover:opacity-90"
          >
            View my work
            <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </a>
          <a
            href={site.resume}
            download
            className="inline-flex items-center gap-2 rounded-full border border-hairline bg-panel px-5 py-2.5 text-sm text-ink transition-colors hover:border-ink"
          >
            <DownloadIcon className="h-4 w-4" />
            Download CV
          </a>
          <div className="ml-1 flex items-center gap-3">
            <a href={site.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="text-body hover:text-ink">
              <GithubIcon className="h-5 w-5" />
            </a>
            <a href={site.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="text-body hover:text-ink">
              <LinkedinIcon className="h-5 w-5" />
            </a>
          </div>
        </motion.div>

        <motion.ul
          className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-hairline bg-hairline sm:grid-cols-3"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
        >
          {hero.quickFacts.map((fact) => (
            <li key={fact} className="bg-panel px-6 py-5 text-sm text-body">
              {fact}
            </li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
