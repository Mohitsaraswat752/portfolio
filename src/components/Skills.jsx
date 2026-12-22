import { skills } from '../data/content';

export default function Skills() {
  return (
    <section
      id="skills"
      className="border-b border-border/70 bg-surface px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 lg:grid-cols-[240px_1fr] lg:gap-12">
        <div>
          <p className="font-mono text-sm font-medium text-accent">02</p>
          <h2 className="mt-1 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Skills
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted">
            Core technologies and fundamentals I work with and study.
          </p>
        </div>

        {/* Compact grouped list — separated by thin rules instead of heavy cards */}
        <dl className="divide-y divide-border border-y border-border">
          {skills.map((group) => (
            <div
              key={group.category}
              className="grid grid-cols-1 gap-3 py-4 sm:grid-cols-[190px_1fr] sm:items-baseline sm:gap-6"
            >
              <dt className="font-display text-base font-semibold text-foreground">
                <span className="inline-flex items-center gap-2">
                  <span
                    className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                    aria-hidden="true"
                  />
                  {group.category}
                </span>
              </dt>
              <dd className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center rounded-md border border-border bg-background px-2.5 py-1 font-mono text-sm text-foreground"
                  >
                    {item}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
