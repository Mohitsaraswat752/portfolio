import { Github, Linkedin, Mail, ArrowUpRight } from 'lucide-react';
import { personal } from '../data/content';

export default function Contact() {
  const contactItems = [
    {
      label: 'GitHub',
      value: 'github.com/Mohitsaraswat752',
      href: personal.github,
      Icon: Github,
      external: true,
    },
    {
      label: 'LinkedIn',
      value: 'in/mohit-saraswat-363918303',
      href: personal.linkedin,
      Icon: Linkedin,
      external: true,
    },
    {
      label: 'Email',
      value: personal.email,
      href: `mailto:${personal.email}`,
      Icon: Mail,
      external: false,
    },
  ];

  return (
    <section
      id="contact"
      className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 lg:grid-cols-[240px_1fr] lg:gap-12">
        <div>
          <p className="font-mono text-sm font-medium text-accent">06</p>
          <h2 className="mt-1 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Let&apos;s Connect
          </h2>
        </div>

        <div className="max-w-3xl">
          <p className="text-lg leading-relaxed text-muted">
            Open to software engineering internships and collaboration
          </p>

          <ul className="mt-8 divide-y divide-border border-y border-border">
            {contactItems.map(({ label, value, href, Icon, external }) => (
              <li key={label}>
                <a
                  href={href}
                  target={external ? '_blank' : undefined}
                  rel={external ? 'noopener noreferrer' : undefined}
                  className="group flex min-h-[56px] items-center justify-between gap-4 py-3 text-foreground transition-colors hover:text-accent"
                >
                  <span className="flex min-w-0 items-center gap-3">
                    <Icon
                      size={20}
                      className="shrink-0 text-accent"
                      aria-hidden="true"
                    />
                    <span className="min-w-0">
                      <span className="block font-display text-base font-semibold">
                        {label}
                      </span>
                      <span className="block break-all font-mono text-sm text-muted transition-colors group-hover:text-accent">
                        {value}
                      </span>
                    </span>
                  </span>
                  <ArrowUpRight
                    size={18}
                    className="shrink-0 text-muted transition-colors group-hover:text-accent"
                    aria-hidden="true"
                  />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
