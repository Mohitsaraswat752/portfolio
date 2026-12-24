import { ArrowDown, Download, Github } from 'lucide-react';
import { personal } from '../data/content';
import FileIntegrityChecker from './FileIntegrityChecker';

export default function Hero() {
  return (
    <section
      id="home"
      className="border-b border-border/70 px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12">
        {/* Left column: Quick recruiter summary */}
        <div className="min-w-0">
          <h1 className="font-display text-4xl font-bold leading-[1.1] tracking-tight text-foreground sm:text-5xl lg:text-[3.5rem]">
            Hi, I&apos;m {personal.name}
          </h1>

          <p className="mt-4 max-w-xl font-display text-xl font-medium leading-snug text-accent sm:text-2xl">
            {personal.role}
          </p>

          <p className="mt-4 inline-flex items-center gap-2 font-mono text-sm font-medium text-foreground">
            <span
              className="h-2 w-2 shrink-0 rounded-full bg-success"
              aria-hidden="true"
            />
            {personal.availability}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-accent-foreground transition-opacity hover:opacity-90"
            >
              <ArrowDown size={16} aria-hidden="true" />
              View Projects
            </a>

            <a
              href={personal.resumeUrl}
              download="Mohit_Saraswat_Resume.pdf"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-border bg-surface px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-accent hover:text-accent"
            >
              <Download size={16} aria-hidden="true" />
              Download Resume
            </a>

            <a
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-border bg-surface px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-accent hover:text-accent"
            >
              <Github size={16} aria-hidden="true" />
              GitHub
            </a>
          </div>
        </div>

        {/* Right column: Interactive SHA-256 demo */}
        <div className="min-w-0">
          <FileIntegrityChecker />
        </div>
      </div>
    </section>
  );
}
