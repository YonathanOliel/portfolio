import { site } from "../data/site";
import Reveal from "./Reveal";
import { DownloadIcon, GithubIcon, LinkedinIcon, MailIcon } from "./icons";

export default function Contact() {
  return (
    <section id="contact" className="border-t border-hairline py-20 md:py-28">
      <div className="wrap">
        <Reveal>
          <p className="kicker mb-4">Contact</p>
          <h2 className="max-w-3xl font-serif text-3xl font-medium leading-tight text-ink md:text-5xl">
            If any of this lines up with what you are hiring for, I would be glad to talk.
          </h2>
          <p className="mt-5 max-w-xl text-lg text-body">
            I am based in {site.location} and open to Solutions Engineering, DevOps and technical
            customer facing roles. The fastest way to reach me is email or LinkedIn.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${site.email}`}
              className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm text-paper transition-opacity hover:opacity-90"
            >
              <MailIcon className="h-4 w-4" />
              {site.email}
            </a>
            <a
              href={site.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-hairline bg-panel px-5 py-2.5 text-sm text-ink transition-colors hover:border-ink"
            >
              <LinkedinIcon className="h-4 w-4" />
              LinkedIn
            </a>
            <a
              href={site.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-hairline bg-panel px-5 py-2.5 text-sm text-ink transition-colors hover:border-ink"
            >
              <GithubIcon className="h-4 w-4" />
              GitHub
            </a>
            <a
              href={site.resume}
              download
              className="inline-flex items-center gap-2 rounded-full border border-hairline bg-panel px-5 py-2.5 text-sm text-ink transition-colors hover:border-ink"
            >
              <DownloadIcon className="h-4 w-4" />
              Download CV
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
