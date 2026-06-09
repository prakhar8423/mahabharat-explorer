import { Link } from "react-router-dom";

export function Footer() {
  return (
    <footer className="mt-20 border-t border-border">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 px-6 py-10 text-center sm:flex-row sm:justify-between sm:text-left">
        <div className="flex items-center gap-2.5">
          <span className="grid size-8 place-items-center rounded-md bg-primary font-display text-base font-bold text-primary-foreground">
            म
          </span>
          <span className="font-display text-sm font-semibold">
            Mahabharat Explorer
          </span>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
          An educational companion to the epic attributed to the sage Vyasa.
          Content compiled from widely documented retellings of the Mahabharata.
        </p>
        <nav className="flex gap-4 text-sm text-muted-foreground">
          <Link to="/characters" className="transition-colors hover:text-foreground">
            Characters
          </Link>
          <Link to="/gita" className="transition-colors hover:text-foreground">
            Gita
          </Link>
          <Link to="/quiz" className="transition-colors hover:text-foreground">
            Quiz
          </Link>
        </nav>
      </div>
    </footer>
  );
}
