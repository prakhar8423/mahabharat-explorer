export function SectionHeader({ devanagari, title, description }) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      {devanagari && (
        <p className="devanagari mb-2 font-display text-2xl font-semibold text-primary">
          {devanagari}
        </p>
      )}
      <h1 className="text-balance font-display text-4xl font-bold tracking-tight sm:text-5xl">
        {title}
      </h1>
      {description && (
        <p className="mx-auto mt-4 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
          {description}
        </p>
      )}
    </div>
  );
}
