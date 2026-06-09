import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { GitaTeachingTab } from "@/components/GitaTeachingTab";
import { gitaChapters, gitaIntro, gitaTeachings } from "@/data/gita";

export function GitaSection() {
  return (
    <div className="space-y-16">
      <div className="rounded-xl border border-border bg-card p-6 sm:p-8">
        <div className="devanagari font-display text-xl font-semibold text-primary">
          भगवद्गीता
        </div>
        <h2 className="mt-1 font-display text-2xl font-semibold">
          The Song of the Divine
        </h2>
        <p className="mt-3 max-w-3xl text-pretty leading-relaxed text-foreground/90">
          {gitaIntro}
        </p>
      </div>

      <div>
        <h2 className="font-display text-2xl font-semibold">Core Teachings</h2>
        <p className="mt-1 text-muted-foreground">
          Five threads that run through Krishna's counsel to Arjuna.
        </p>

        <Tabs defaultValue={gitaTeachings[0].id} className="mt-6 gap-6">
          <TabsList className="h-auto w-full flex-wrap justify-start gap-1.5 bg-transparent p-0">
            {gitaTeachings.map((teaching) => (
              <TabsTrigger
                key={teaching.id}
                value={teaching.id}
                className="rounded-full border border-border bg-card px-4 py-1.5 text-sm data-[state=active]:border-primary data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-none"
              >
                {teaching.title}
              </TabsTrigger>
            ))}
          </TabsList>

          {gitaTeachings.map((teaching) => (
            <TabsContent key={teaching.id} value={teaching.id} className="mt-0">
              <GitaTeachingTab teaching={teaching} />
            </TabsContent>
          ))}
        </Tabs>
      </div>

      <div>
        <h2 className="font-display text-2xl font-semibold">
          The Eighteen Chapters
        </h2>
        <p className="mt-1 text-muted-foreground">
          700 verses across eighteen chapters of yoga.
        </p>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {gitaChapters.map((chapter) => (
            <div
              key={chapter.number}
              className="flex flex-col rounded-xl border border-border bg-card p-5 transition-colors hover:border-primary/40"
            >
              <div className="flex items-baseline justify-between gap-3">
                <span className="font-display text-2xl font-bold text-primary">
                  {String(chapter.number).padStart(2, "0")}
                </span>
                <span className="text-xs font-medium text-muted-foreground">
                  {chapter.shlokaCount} verses
                </span>
              </div>
              <h3 className="mt-2 font-display text-base font-semibold leading-tight">
                {chapter.title}
              </h3>
              <p className="mt-1.5 text-sm leading-snug text-muted-foreground">
                {chapter.summary}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
