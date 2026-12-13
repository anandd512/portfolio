import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { ArrowLeft, ArrowRight, ArrowUpRight, Github, Keyboard } from 'lucide-react';
import { Markdown } from '@/components/Markdown';
import { Footer } from '@/components/Footer';
import { Reveal } from '@/components/Reveal';
import { ScreenshotButton, ScreenshotViewer } from '@/components/ScreenshotViewer';
import {
  getAdjacentProjects,
  getAllProjects,
  getProject,
  hexToRgbChannels,
  parseCaseStudy,
  type ProjectGlance,
} from '@/lib/content';

export function generateStaticParams() {
  return getAllProjects().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  const url = `/projects/${project.slug}/`;
  const image = { url: `/og/${project.slug}.png`, width: 1200, height: 630, alt: project.title };
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: url },
    openGraph: { title: project.title, description: project.summary, url, type: 'article', images: [image] },
    twitter: { card: 'summary_large_image', title: project.title, description: project.summary, images: [image.url] },
  };
}

const BRIEF_LABELS: [keyof ProjectGlance, string][] = [
  ['problem', 'Problem'],
  ['user', 'For'],
  ['insight', 'Insight'],
  ['bet', 'The bet'],
  ['win', 'Success looks like'],
  ['outcome', 'Outcome'],
];

function isExternal(href: string) {
  return href.startsWith('http');
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const { prev, next } = getAdjacentProjects(slug);
  const brief = BRIEF_LABELS.filter(([key]) => project.glance[key]);
  const { intro, sections } = parseCaseStudy(project.content);

  // Every screenshot of the project, in order, for the full-screen viewer.
  const images = [...(project.cover ? [project.cover] : []), ...project.gallery];
  const galleryOffset = project.cover ? 1 : 0;
  const hasBuildNotes = project.buildMetrics.length > 0 || project.techStack.length > 0 || project.aiModels.length > 0;

  return (
    <>
      <main id="main" style={{ ['--project' as string]: hexToRgbChannels(project.accent) }}>
        <ScreenshotViewer images={images}>
          <article className="pt-24 md:pt-28">
            {/* ---------- header ---------- */}
            <div className="wrap">
              <Link
                href="/#projects"
                className="inline-flex items-center gap-2 text-sm text-ink-soft transition-colors hover:text-ink"
              >
                <ArrowLeft size={15} /> All projects
              </Link>

              <header className="mt-10 grid items-end gap-8 lg:grid-cols-12">
                <div className="lg:col-span-8">
                  <p className="rise flex flex-wrap items-center gap-2 font-mono text-xs uppercase tracking-[0.1em] text-ink-soft">
                    <span className="size-1.5 rounded-full bg-project" />
                    Side project · {project.status} · {project.when}
                  </p>
                  <h1 className="display mt-4 text-[clamp(3rem,7vw,5.4rem)] leading-[1]">{project.title}</h1>
                  <p className="rise mt-6 max-w-[56ch] text-xl leading-relaxed text-ink-soft">{project.summary}</p>
                </div>

                {project.demoUrl || project.repoUrl ? (
                  <div className="rise flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
                    {project.demoUrl ? (
                      <a
                        className="btn btn-primary"
                        href={project.demoUrl}
                        target={isExternal(project.demoUrl) ? '_blank' : undefined}
                        rel={isExternal(project.demoUrl) ? 'noopener noreferrer' : undefined}
                      >
                        {project.demoLabel ?? 'Try it'}
                        <ArrowUpRight size={16} />
                      </a>
                    ) : null}
                    {project.repoUrl ? (
                      <a className="btn btn-ghost" href={project.repoUrl} target="_blank" rel="noopener noreferrer">
                        <Github size={16} /> Source
                      </a>
                    ) : null}
                  </div>
                ) : null}
              </header>
            </div>

            {/* ---------- hero media ---------- */}
            {project.embedUrl ? (
              // A playable demo beats a screenshot: it takes the hero slot.
              <section id="play" className="wrap mt-12" aria-labelledby="play-title">
                <div className="rise rounded-2xl bg-project/[0.08] p-3 sm:p-6 md:p-8">
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-3 px-1">
                    <h2 id="play-title" className="display text-2xl">
                      Play it here
                    </h2>
                    <p className="inline-flex items-center gap-2 text-sm text-ink-soft">
                      <Keyboard size={16} /> Click the board, then use the arrow keys.
                    </p>
                  </div>
                  <div className="overflow-x-auto rounded-xl border border-line/10 bg-black">
                    <iframe
                      src={project.embedUrl}
                      title={`${project.title}, playable`}
                      className="mx-auto block h-[800px] w-full min-w-[640px]"
                    />
                  </div>
                  <p className="mt-3 px-1 text-sm text-ink-soft">
                    Best on a laptop. It needs arrow keys, and I chose not to build touch controls.
                  </p>
                </div>
              </section>
            ) : project.cover ? (
              <div className="wrap mt-12">
                <div className="rise rounded-2xl bg-project/[0.08] p-3 sm:p-6 md:p-10">
                  <ScreenshotButton index={0} label={project.cover.alt}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={project.cover.src}
                      alt={project.cover.alt}
                      width={1600}
                      height={1000}
                      className="w-full rounded-lg border border-line/10 shadow-[0_30px_60px_-30px_rgb(var(--ink)/0.45)]"
                    />
                  </ScreenshotButton>
                </div>
              </div>
            ) : null}

            {/* ---------- in brief ---------- */}
            {brief.length > 0 ? (
              <section className="wrap mt-20" aria-labelledby="brief-title">
                <Reveal>
                  <h2 id="brief-title" className="eyebrow">
                    In brief
                  </h2>
                  <dl className="mt-6 grid border-t border-line/10 sm:grid-cols-2 lg:grid-cols-3">
                    {brief.map(([key, label]) => (
                      <div key={key} className="border-b border-line/10 py-6 sm:pr-8">
                        <dt className="font-mono text-[11px] uppercase tracking-[0.1em] text-project">{label}</dt>
                        <dd className="mt-2 leading-relaxed text-ink/85">{project.glance[key]}</dd>
                      </div>
                    ))}
                  </dl>
                </Reveal>
              </section>
            ) : null}

            {/* ---------- case study ---------- */}
            <div className="wrap mt-16 md:mt-24">
              {intro ? (
                <Reveal className="mb-12 lg:ml-[25%]">
                  <Markdown>{intro}</Markdown>
                </Reveal>
              ) : null}
              <ol className="space-y-16 md:space-y-20">
                {sections.map((s, i) => (
                  <Reveal as="li" key={s.title} className="grid gap-4 lg:grid-cols-12 lg:gap-12">
                    <div className="lg:col-span-3">
                      <p className="flex items-baseline gap-3 font-mono text-xs uppercase tracking-[0.1em] lg:sticky lg:top-24 lg:flex-col lg:gap-1.5">
                        <span className="text-ink-soft">{String(i + 1).padStart(2, '0')}</span>
                        {s.stage ? <span className="text-project">{s.stage}</span> : null}
                      </p>
                    </div>
                    <section className="min-w-0 lg:col-span-9" aria-label={s.title}>
                      <h2 className="display max-w-[24ch] text-[clamp(1.8rem,3vw,2.4rem)] leading-tight">{s.title}</h2>
                      {s.body ? (
                        <div className="mt-5">
                          <Markdown>{s.body}</Markdown>
                        </div>
                      ) : null}
                    </section>
                  </Reveal>
                ))}
              </ol>
            </div>

            {/* ---------- screens ---------- */}
            {project.gallery.length > 0 ? (
              <Reveal as="section" className="wrap mt-24">
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <h2 className="eyebrow">Screens</h2>
                  <p className="text-sm text-ink-soft">Click any screen to view it full size.</p>
                </div>
                <div className="mt-6 grid gap-6 sm:grid-cols-2">
                  {project.gallery.map((img, i) => (
                    <figure key={img.src} className="rounded-xl bg-project/[0.07] p-3">
                      <ScreenshotButton index={i + galleryOffset} label={img.alt}>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={img.src}
                          alt={img.alt}
                          width={1600}
                          height={1000}
                          loading="lazy"
                          decoding="async"
                          className="w-full rounded-md border border-line/10"
                        />
                      </ScreenshotButton>
                      {img.caption ? (
                        <figcaption className="px-1 pb-1 pt-3 text-sm leading-relaxed text-ink-soft">{img.caption}</figcaption>
                      ) : null}
                    </figure>
                  ))}
                </div>
              </Reveal>
            ) : null}

            {/* ---------- build notes ---------- */}
            {hasBuildNotes ? (
              <Reveal as="section" className="wrap mt-24" aria-labelledby="build-title">
                <h2 id="build-title" className="eyebrow">
                  Build notes
                </h2>
                <div className="mt-6 grid gap-10 border-t border-line/10 pt-8 md:grid-cols-3">
                  {project.buildMetrics.length > 0 ? (
                    <dl className="space-y-3">
                      {project.buildMetrics.map((m) => (
                        <div key={m.label} className="flex items-baseline justify-between gap-4 border-b border-line/10 pb-3 last:border-0">
                          <dt className="text-sm text-ink-soft">{m.label}</dt>
                          <dd className="text-right text-sm">{m.value}</dd>
                        </div>
                      ))}
                    </dl>
                  ) : null}
                  {project.techStack.length > 0 ? (
                    <div>
                      <h3 className="text-sm text-ink-soft">Built with</h3>
                      <ul className="mt-3 flex flex-wrap gap-1.5">
                        {project.techStack.map((t) => (
                          <li key={t} className="chip !px-2.5 !py-0.5">
                            {t}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null}
                  {project.aiModels.length > 0 ? (
                    <div>
                      <h3 className="text-sm text-ink-soft">AI models I built it with</h3>
                      <ul className="mt-3 flex flex-wrap gap-1.5">
                        {project.aiModels.map((m) => (
                          <li key={m} className="chip !px-2.5 !py-0.5">
                            {m}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null}
                </div>
              </Reveal>
            ) : null}

            {/* ---------- more projects ---------- */}
            {prev && next ? (
              <nav aria-label="More projects" className="wrap mt-24 grid gap-px overflow-hidden border-y border-line/10 pb-0 sm:grid-cols-2">
                <Link href={`/projects/${prev.slug}/`} className="group py-8 pr-6">
                  <span className="inline-flex items-center gap-1.5 text-sm text-ink-soft">
                    <ArrowLeft size={15} className="transition-transform group-hover:-translate-x-0.5" /> Previous
                  </span>
                  <span className="display mt-2 block text-2xl">{prev.title}</span>
                </Link>
                <Link href={`/projects/${next.slug}/`} className="group py-8 text-right sm:pl-6">
                  <span className="inline-flex items-center gap-1.5 text-sm text-ink-soft">
                    Next <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
                  </span>
                  <span className="display mt-2 block text-2xl">{next.title}</span>
                </Link>
              </nav>
            ) : null}
            <div className="pb-24" />
          </article>
        </ScreenshotViewer>
      </main>
      <Footer />
    </>
  );
}
