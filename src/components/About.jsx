import { about } from '../data/content';

export default function About() {
  return (
    <section
      id="about"
      className="border-b border-border/70 px-4 py-14 sm:px-6 sm:py-16 lg:px-8"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-5 lg:grid-cols-[200px_1fr] lg:gap-12">
        <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          About
        </h2>

        <div className="max-w-3xl space-y-4">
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
