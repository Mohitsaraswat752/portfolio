import { ExternalLink, Flame, CalendarDays, CheckCircle2 } from 'lucide-react';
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
  const { stats } = leetcode;

  return (
    <section
      id="coding-profiles"
      className="border-b border-border/70 px-4 py-14 sm:px-6 sm:py-16 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Coding Profiles
            </h2>
            <p className="mt-2 max-w-2xl text-base leading-relaxed text-muted">
              {leetcode.description}
            </p>
          </div>

          <a
            href={leetcode.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 self-start rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-accent-foreground transition-opacity hover:opacity-90 sm:self-auto"
          >
            <ExternalLink size={16} aria-hidden="true" />
            View LeetCode Profile
          </a>
        </div>

        <div className="mt-8 rounded-2xl border border-border bg-surface p-5 shadow-card sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-accent/35 bg-accent/10 text-accent">
                <LeetCodeIcon className="h-5 w-5" />
              </span>
              <div>
                <p className="font-mono text-xs font-medium uppercase tracking-wider text-accent">
                  {leetcode.platform}
                </p>
                <p className="font-display text-lg font-bold text-foreground">
                  {leetcode.username}
                </p>
              </div>
            </div>

            <p className="font-mono text-xs text-muted">
              as of {leetcode.asOf}
            </p>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {/* Problems solved + breakdown */}
            <div className="rounded-xl border border-border bg-background p-4">
              <div className="flex items-center gap-2 text-sm font-medium text-muted">
                <CheckCircle2 size={16} className="shrink-0 text-accent" aria-hidden="true" />
                <span>Problems Solved</span>
              </div>
              <p className="mt-2 font-display text-3xl font-bold tracking-tight text-foreground">
                {stats.totalSolved}
              </p>
              <div className="mt-3 flex flex-wrap gap-2 font-mono text-xs font-medium">
                <span className="rounded border border-border bg-surface px-2 py-0.5 text-success">
                  {stats.easy} easy
                </span>
                <span className="rounded border border-border bg-surface px-2 py-0.5 text-warning">
                  {stats.medium} medium
                </span>
                <span className="rounded border border-border bg-surface px-2 py-0.5 text-danger">
                  {stats.hard} hard
                </span>
              </div>
            </div>

            {/* Active days */}
            <div className="rounded-xl border border-border bg-background p-4">
              <div className="flex items-center gap-2 text-sm font-medium text-muted">
                <CalendarDays size={16} className="shrink-0 text-accent" aria-hidden="true" />
                <span>Active Days</span>
              </div>
              <p className="mt-2 font-display text-3xl font-bold tracking-tight text-foreground">
                {stats.activeDays}
              </p>
              <p className="mt-3 font-mono text-xs text-muted">
                Past year activity
              </p>
            </div>

            {/* Max streak */}
            <div className="rounded-xl border border-border bg-background p-4">
              <div className="flex items-center gap-2 text-sm font-medium text-muted">
                <Flame size={16} className="shrink-0 text-accent" aria-hidden="true" />
                <span>Max Streak</span>
              </div>
              <p className="mt-2 font-display text-3xl font-bold tracking-tight text-foreground">
                {stats.maxStreak}-day
              </p>
              <p className="mt-3 font-mono text-xs text-muted">
                All-time maximum
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
