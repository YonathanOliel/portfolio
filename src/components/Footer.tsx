import { footer, nav, site } from "../data/site";
import { GithubIcon, LinkedinIcon, MailIcon } from "./icons";

export default function Footer() {
  return (
    <footer className="border-t border-hairline py-12">
      <div className="wrap flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-serif text-lg text-ink">Yonathan Oliel</p>
          <p className="mt-1 text-sm text-muted">{site.role} · {site.location}</p>
        </div>

        <nav className="flex flex-wrap gap-x-6 gap-y-2" aria-label="Footer">
          {nav.map((item) => (
            <a key={item.href} href={item.href} className="text-sm text-body hover:text-ink">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <a href={`mailto:${site.email}`} aria-label="Email" className="text-body hover:text-ink">
            <MailIcon className="h-5 w-5" />
          </a>
          <a href={site.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="text-body hover:text-ink">
            <GithubIcon className="h-5 w-5" />
          </a>
          <a href={site.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="text-body hover:text-ink">
            <LinkedinIcon className="h-5 w-5" />
          </a>
        </div>
      </div>

      <div className="wrap mt-8 flex flex-col gap-1 border-t border-hairline pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} Yonathan Oliel. All rights reserved.</p>
        <p>{footer.note}</p>
      </div>
    </footer>
  );
}
