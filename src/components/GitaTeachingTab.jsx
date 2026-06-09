export function GitaTeachingTab({ teaching }) {
  return (
    <div className="rounded-xl border border-border bg-card p-6 sm:p-8">
      <h3 className="font-display text-xl font-semibold text-primary">
        {teaching.title}
      </h3>

      <div className="mt-5 rounded-lg bg-muted/60 p-5">
        <p className="devanagari whitespace-pre-line text-center text-lg leading-loose">
          {teaching.shloka}
        </p>
      </div>

      <div className="mt-5 space-y-4">
        <div>
          <h4 className="font-display text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            Transliteration
          </h4>
          <p className="mt-1.5 whitespace-pre-line text-sm italic leading-relaxed text-foreground/80">
            {teaching.transliteration}
          </p>
        </div>
        <div>
          <h4 className="font-display text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            Translation
          </h4>
          <p className="mt-1.5 text-pretty leading-relaxed text-foreground/90">
            “{teaching.translation}”
          </p>
        </div>
        <div>
          <h4 className="font-display text-xs font-semibold uppercase tracking-wide text-primary">
            The Teaching
          </h4>
          <p className="mt-1.5 text-pretty leading-relaxed text-foreground/90">
            {teaching.explanation}
          </p>
        </div>
      </div>
    </div>
  );
}
