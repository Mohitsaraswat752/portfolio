import {
  Github,
  ExternalLink,
  CheckCircle2,
  Clock,
  Users,
  ArrowUpRight,
} from 'lucide-react';
import {
  featuredProject,
  mediumProjects,
  moreProjects,
} from '../data/content';

function StatusPill({ status }) {
  const isCompleted = status.toLowerCase() === 'completed';
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/35 bg-accent/10 px-3 py-1 font-mono text-xs font-medium text-accent">
      {isCompleted ? (
        <CheckCircle2 size={13} aria-hidden="true" />
      ) : (
        <Clock size={13} aria-hidden="true" />
      )}
      {status}
    </span>
  );
}

function TechTag({ label }) {
  return (
    <span className="inline-flex items-center rounded-md border border-border bg-background px-2.5 py-0.5 font-mono text-xs font-medium text-foreground">
      {label}
    </span>
  );
}

function FeaturedProjectCard({ project }) {
  return (
    <article className="overflow-hidden rounded-2xl border border-border bg-surface shadow-card">
      <div className="grid grid-cols-1 lg:grid-cols-[1.08fr_0.92fr]">
        {/* Real uploaded screenshots side-by-side */}
        <div className="screenshot-frame flex flex-col justify-center border-b border-border p-4 sm:p-6 lg:border-b-0 lg:border-r">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {project.screenshots.map((shot) => (
              <figure key={shot.src} className="min-w-0">
                <div className="overflow-hidden rounded-xl border border-border bg-surface shadow-card">
                  <img
                    src={shot.src}
                    alt={shot.alt}
                    className="block h-auto w-full object-contain"
                  />
                </div>
                <figcaption className="mt-2 text-center font-mono text-xs text-muted">
                  {shot.label}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

        {/* Featured Project Details */}
        <div className="flex flex-col p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-xs font-medium uppercase tracking-wider text-accent">
              Featured Project
            </span>
            <StatusPill status={project.status} />
          </div>

          <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            {project.title}
          </h3>
          <p className="mt-1 font-mono text-sm text-muted">
            {project.appTitle}
          </p>

          <p className="mt-4 text-base leading-relaxed text-foreground/90">
            <span className="font-semibold text-foreground">Problem: </span>
            {project.problem}
          </p>

          <div className="mt-4">
            <p className="font-mono text-xs font-medium uppercase tracking-wider text-accent">
              Key Features
            </p>
            <ul className="mt-2.5 space-y-1.5">
              {project.features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-muted"
                >
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                    aria-hidden="true"
                  />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <TechTag key={tech} label={tech} />
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            {project.liveDemo && (
              <a
                href={project.liveDemo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-accent-foreground transition-opacity hover:opacity-90"
              >
                <ExternalLink size={16} aria-hidden="true" />
                Live Demo
              </a>
            )}
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-border bg-background px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-accent hover:text-accent"
              >
                <Github size={16} aria-hidden="true" />
                Code
              </a>
            )}
          </div>

          {project.liveDemo && project.liveDemoNote && (
            <p className="mt-3 text-sm text-muted">
              {project.liveDemoNote}
            </p>
          )}
        </div>
      </div>
    </article>
  );
}

function MediumProjectCard({ project }) {
  return (
    <article className="flex flex-col rounded-xl border border-border bg-surface p-6 shadow-card transition-colors hover:border-accent/50 sm:p-7">
      <div className="flex flex-wrap items-center gap-2">
        <StatusPill status={project.status} />
        {project.label && (
          <span className="inline-flex items-center gap-1 rounded-full border border-border bg-background px-2.5 py-1 font-mono text-xs font-medium text-muted">
            <Users size={12} aria-hidden="true" />
            {project.label}
          </span>
        )}
      </div>

      <h3 className="mt-4 font-display text-xl font-bold tracking-tight text-foreground sm:text-2xl">
        {project.title}
      </h3>

      {project.myRole && (
        <p className="mt-2 font-mono text-xs text-accent">
          <span className="font-semibold">My role:</span> {project.myRole}
        </p>
      )}

      <p className="mt-3 text-base leading-relaxed text-foreground/90">
        <span className="font-semibold text-foreground">Problem: </span>
        {project.problem}
      </p>

      <div className="mt-4">
        <p className="font-mono text-xs font-medium uppercase tracking-wider text-accent">
          Key Features
        </p>
        <ul className="mt-2 space-y-1.5">
          {project.features.map((feature) => (
            <li
              key={feature}
              className="flex items-start gap-2.5 text-sm leading-relaxed text-muted"
            >
              <span
                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                aria-hidden="true"
              />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-5 flex flex-wrap gap-2 pt-1">
        {project.techStack.map((tech) => (
          <TechTag key={tech} label={tech} />
        ))}
      </div>

      <div className="mt-auto flex flex-wrap items-center gap-3 pt-6">
        {project.liveDemo && (
          <a
            href={project.liveDemo}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-accent-foreground transition-opacity hover:opacity-90"
          >
            <ExternalLink size={16} aria-hidden="true" />
            Live Demo
          </a>
        )}
        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-border bg-background px-4 py-2 text-sm font-semibold text-foreground transition-colors hover:border-accent hover:text-accent"
          >
            <Github size={16} aria-hidden="true" />
            Code
          </a>
        )}
      </div>
    </article>
  );
}

function MoreProjectsList({ items }) {
  if (!items || items.length === 0) return null;

  return (
    <div className="mt-10 border-t border-border pt-8">
      <h3 className="font-display text-xl font-bold tracking-tight text-foreground">
        More Projects
      </h3>

      <ul className="mt-4 divide-y divide-border rounded-xl border border-border bg-surface">
        {items.map((project) => (
          <li
            key={project.title}
            className="flex flex-col gap-4 p-5 sm:flex-row sm:items-start sm:justify-between"
          >
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2.5">
                <h4 className="font-display text-lg font-semibold text-foreground">
                  {project.title}
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="inline-flex items-center rounded border border-border bg-background px-2 py-0.5 font-mono text-xs text-muted"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              <p className="mt-2 max-w-2xl text-base leading-relaxed text-foreground/90">
                <span className="font-semibold text-foreground">Problem: </span>
                {project.problem}
              </p>
              <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted">
                {project.features.map((feature) => (
                  <li key={feature} className="inline-flex items-center gap-1.5">
                    <span
                      className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                      aria-hidden="true"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-1.5 self-start rounded-lg border border-border bg-background px-4 py-2 text-sm font-semibold text-foreground transition-colors hover:border-accent hover:text-accent"
              >
                <Github size={15} aria-hidden="true" />
                Code
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Projects() {
  return (
    <section
      id="projects"
      className="border-b border-border/70 px-4 py-14 sm:px-6 sm:py-16 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 max-w-2xl">
          <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Projects
          </h2>
          <p className="mt-2 text-base leading-relaxed text-muted">
            Selected full-stack and security-focused projects from my GitHub.
          </p>
        </div>

        {/* Featured Project */}
        <FeaturedProjectCard project={featuredProject} />

        {/* Medium Project Cards */}
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          {mediumProjects.map((project) => (
            <MediumProjectCard key={project.title} project={project} />
          ))}
        </div>

        {/* More Projects */}
        <MoreProjectsList items={moreProjects} />
      </div>
    </section>
  );
}
