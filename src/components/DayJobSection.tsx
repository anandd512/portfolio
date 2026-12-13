import { Reveal } from './Reveal';
import { Emphasis } from './Emphasis';
import { dayJob } from '@/lib/site';

export function DayJobSection() {
  return (
    <section id="work" className="border-t border-line/10 py-24 md:py-32">
      <div className="wrap grid gap-10 lg:grid-cols-12 lg:gap-12">
        <Reveal className="lg:col-span-4">
          <p className="eyebrow">{dayJob.eyebrow}</p>
        </Reveal>

        <div className="lg:col-span-8">
          <Reveal>
            <h2 className="section-title !mt-0 max-w-[18ch]">
              <Emphasis text={dayJob.heading} />
            </h2>
            <div className="mt-8 max-w-[62ch] space-y-5 text-lg leading-relaxed text-ink/80">
              {dayJob.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
