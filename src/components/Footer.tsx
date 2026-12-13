import { ArrowUpRight } from 'lucide-react';
import { CopyEmail } from './CopyEmail';
import { site } from '@/lib/site';

export function Footer() {
  const social = [
    { label: 'LinkedIn', href: site.links.linkedin },
    { label: 'GitHub', href: site.links.github },
  ].filter((l) => l.href);

  return (
    <footer id="contact" className="border-t border-line/10 bg-paper-deep/60">
      <div className="wrap grid gap-10 pb-10 pt-24 md:pt-28 lg:grid-cols-12 lg:gap-12">
        <p className="eyebrow lg:col-span-4">{site.contact.eyebrow}</p>

        <div className="lg:col-span-8">
          <h2 className="display text-[clamp(2.6rem,6vw,4.6rem)] leading-none">{site.contact.heading}</h2>
          <p className="mt-6 max-w-[52ch] text-lg leading-relaxed text-ink-soft">{site.contact.body}</p>

          <div className="mt-9">
            <CopyEmail email={site.email} copiedText={site.contact.copied} />
          </div>

          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[15px]">
            {social.map((l) => (
              <li key={l.label}>
                <a className="link-underline inline-flex items-center gap-1" href={l.href} target="_blank" rel="noopener noreferrer">
                  {l.label} <ArrowUpRight size={14} className="text-ink-soft" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <p className="border-t border-line/10 pt-8 text-sm text-ink-soft lg:col-span-12 lg:mt-14">
          © {new Date().getFullYear()} {site.name} · {site.location} · {site.footerNote}
        </p>
      </div>
    </footer>
  );
}
