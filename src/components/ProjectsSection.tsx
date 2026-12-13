import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Reveal } from './Reveal';
import { Emphasis } from './Emphasis';
import { hexToRgbChannels, type ProjectMeta } from '@/lib/content';
import { projectsSection } from '@/lib/site';

function ProjectRow({ project }: { project: ProjectMeta }) {
  const href = `/projects/${project.slug}/`;
  const external = project.demoUrl?.startsWith('http');

  return (
    <article
      style={{ ['--project' as string]: hexToRgbChannels(project.accent) }}
      className="group relative grid gap-6 py-10 md:grid-cols-12 md:gap-10 md:py-12"
    >
      <div className="flex flex-col md:col-span-6 lg:col-span-5">
        <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.1em] text-ink-soft">
          <span className="size-1.5 rounded-full bg-project" />
          {project.status} · {project.when}
        </p>
        <h3 className="display mt-3 text-[2.1rem] leading-tight">
          {/* Stretched link: the whole row is clickable without nesting links. */}
          <Link href={href} className="after:absolute after:inset-0 after:content-['']">
            {project.title}
          </Link>
        </h3>
        <p className="mt-3 max-w-[48ch] leading-relaxed text-ink-soft">{project.summary}</p>
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-[15px] md:mt-auto md:pt-6">
          <span className="inline-flex items-center gap-1.5 font-medium">
            Read the case study
            <ArrowRight size={15} className="transition-transform duration-300 ease-smooth group-hover:translate-x-1" />
          </span>
          {project.demoUrl ? (
            <a
              href={project.demoUrl}
              target={external ? '_blank' : undefined}
              rel={external ? 'noopener noreferrer' : undefined}
              className="relative z-10 inline-flex items-center gap-1 text-ink-soft transition-colors hover:text-ink"
            >
              {project.demoLabel ?? 'Try it'}
              <ArrowUpRight size={14} />
            </a>
          ) : null}
        </div>
      </div>

      {project.cover ? (
        <div className="overflow-hidden rounded-xl bg-project/[0.08] p-3 sm:p-4 md:col-span-6 lg:col-span-7">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={project.cover.src}
            alt={project.cover.alt}
            width={1600}
            height={1000}
            loading="lazy"
            decoding="async"
            className="aspect-[16/10] w-full rounded-md border border-line/10 object-cover object-top transition-transform duration-700 ease-smooth group-hover:scale-[1.012]"
          />
        </div>
      ) : null}
    </article>
  );
}

export function ProjectsSection({ projects }: { projects: ProjectMeta[] }) {
  return (
    <section id="projects" className="border-t border-line/10 py-24 md:py-32">
      <div className="wrap">
        <Reveal className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <p className="eyebrow lg:col-span-4">{projectsSection.eyebrow}</p>
          <div className="lg:col-span-8">
            <h2 className="section-title !mt-0 max-w-[20ch]">
              <Emphasis text={projectsSection.heading} />
            </h2>
            <p className="mt-6 max-w-[60ch] text-lg leading-relaxed text-ink-soft">{projectsSection.sub}</p>
          </div>
        </Reveal>

        <div className="mt-14 divide-y divide-line/10 border-y border-line/10">
          {projects.map((p) => (
            <Reveal key={p.slug}>
              <ProjectRow project={p} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
