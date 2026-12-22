import { about } from '../data/content';

export default function About() {
  return (
    <section
      id="about"
      className="border-b border-border/70 px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 lg:grid-cols-[240px_1fr] lg:gap-12">
        <div>
          <p className="font-mono text-sm font-medium text-accent">01</p>
          <h2 className="mt-1 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            About
          </h2>
        </div>

        <div className="max-w-3xl space-y-5">
          {about.paragraphs.map((paragraph, index) => (
            <p
              key={index}
              className="text-base leading-relaxed text-foreground/90 sm:text-[1.0625rem]"
            >
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
