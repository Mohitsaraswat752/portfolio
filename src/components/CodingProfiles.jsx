import { ExternalLink } from 'lucide-react';
import { codingProfiles } from '../data/content';

function LeetCodeIcon({ className = '' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M13.4 3.5L6.5 10.4a3 3 0 0 0 0 4.2l4.4 4.4a3 3 0 0 0 4.2 0l2.8-2.8" />
      <path d="M17.9 7.8l-2.8-2.8a3 3 0 0 0-4.2 0" />
      <path d="M11 12.5h9" />
    </svg>
  );
}

export default function CodingProfiles() {
  const { leetcode } = codingProfiles;

  return (
    <section
      id="coding-profiles"
      className="border-b border-border/70 px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 max-w-2xl">
          <p className="font-mono text-sm font-medium text-accent">03</p>
          <h2 className="mt-1 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Coding Profiles
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted">
            Competitive programming and Data Structures &amp; Algorithms practice.
          </p>
        </div>

        <article className="overflow-hidden rounded-2xl border border-border bg-surface shadow-card">
          {/* Profile header bar */}
          <div className="flex flex-col gap-5 border-b border-border p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="min-w-0">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-accent/35 bg-accent/10 text-accent">
                  <LeetCodeIcon className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-xs font-medium uppercase tracking-wider text-accent">
                    {leetcode.platform}
                  </p>
                  <h3 className="font-display text-2xl font-bold tracking-tight text-foreground">
                    {leetcode.username}
                  </h3>
                </div>
              </div>

              <p className="mt-4 max-w-2xl text-base leading-relaxed text-foreground/90">
                {leetcode.description}
              </p>
            </div>

            <div className="shrink-0">
              <a
                href={leetcode.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-accent-foreground transition-opacity hover:opacity-90 sm:w-auto"
              >
                <ExternalLink size={16} aria-hidden="true" />
                View LeetCode Profile
              </a>
            </div>
          </div>

          {/* Full-width uncropped profile screenshot */}
          <div className="bg-background p-3 sm:p-5">
            <img
              src={leetcode.screenshot}
              alt={leetcode.screenshotAlt}
              loading="lazy"
              className="block h-auto w-full rounded-lg border border-border"
            />
            <p className="mt-3 font-mono text-xs leading-relaxed text-muted">
              Historical snapshot from my LeetCode profile screenshot — click &ldquo;View LeetCode Profile&rdquo; for current activity.
            </p>
          </div>
        </article>
      </div>
    </section>
  );
}
