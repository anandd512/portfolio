import { ArrowUpRight } from 'lucide-react';
import { site } from '@/lib/site';
import { Emphasis } from './Emphasis';

export function Hero() {
  const links = [
    { label: 'LinkedIn', href: site.links.linkedin },
    { label: 'GitHub', href: site.links.github },
  ].filter((l) => l.href);

  return (
    <section id="top" className="pb-20 pt-32 md:pb-28 md:pt-44">
      <div className="wrap">
        <p className="rise eyebrow">
          {site.name} · {site.title} · {site.location}
        </p>
        <h1 className="rise display mt-6 max-w-[16ch] text-[clamp(2.8rem,7.2vw,6rem)] leading-[1.02]" style={{ ['--rise-delay' as string]: '60ms' }}>
          <Emphasis text={site.heroHeadline} />
        </h1>
        <p className="rise mt-8 max-w-[60ch] text-lg leading-relaxed text-ink-soft md:text-xl md:leading-relaxed" style={{ ['--rise-delay' as string]: '120ms' }}>
          {site.heroSub}
        </p>

        <dl
          className="rise mt-14 grid gap-x-8 gap-y-6 border-t border-line/10 pt-8 sm:grid-cols-2 lg:grid-cols-4"
          style={{ ['--rise-delay' as string]: '180ms' }}
        >
          {site.facts.map((f) => (
            <div key={f.label}>
              <dt className="eyebrow">{f.label}</dt>
              <dd className="mt-2 max-w-[28ch] leading-snug">{f.value}</dd>
            </div>
          ))}
        </dl>

        <ul className="rise mt-10 flex flex-wrap gap-x-6 gap-y-2 text-[15px]" style={{ ['--rise-delay' as string]: '220ms' }}>
          <li>
            <a href="#contact" className="link-underline">
              Email
            </a>
          </li>
          {links.map((l) => (
            <li key={l.label}>
              <a href={l.href} target="_blank" rel="noopener noreferrer" className="link-underline inline-flex items-center gap-1">
                {l.label} <ArrowUpRight size={14} className="text-ink-soft" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
