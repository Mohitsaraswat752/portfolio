import { personal } from '../data/content';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-surface px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 text-sm text-muted sm:flex-row">
        <p>
          &copy; {year} {personal.name}. All rights reserved.
        </p>
        <p>
          Built with{' '}
          <span className="font-medium text-foreground">React</span> &amp;{' '}
          <span className="font-medium text-foreground">Tailwind CSS</span>
        </p>
      </div>
    </footer>
  );
}
