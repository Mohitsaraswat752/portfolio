import { GraduationCap } from 'lucide-react';
import { education } from '../data/content';

export default function Education() {
  return (
    <section
      id="education"
      className="border-b border-border/70 bg-surface px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 lg:grid-cols-[240px_1fr] lg:gap-12">
        <div>
          <p className="font-mono text-sm font-medium text-accent">05</p>
          <h2 className="mt-1 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Education
          </h2>
        </div>

        <div className="max-w-3xl border-l-2 border-accent pl-6 sm:pl-8">
          <div className="flex items-start gap-3">
            <GraduationCap
              size={22}
              className="mt-1 shrink-0 text-accent"
              aria-hidden="true"
            />
            <div>
              <h3 className="font-display text-2xl font-bold tracking-tight text-foreground">
                {education.institution}
              </h3>
              <p className="mt-2 text-base font-medium text-foreground">
                {education.degree}
              </p>
              <p className="mt-1 font-mono text-sm text-accent">
                {education.status}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
