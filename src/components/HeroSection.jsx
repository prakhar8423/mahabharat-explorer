import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, Scroll, Swords } from "lucide-react";
import { Button } from "@/components/ui/button";

const stats = [
  { value: "18", label: "Parvas" },
  { value: "100,000", label: "Shlokas" },
  { value: "18", label: "Days of War" },
];

const quickLinks = [
  { to: "/characters", label: "Characters", icon: BookOpen },
  { to: "/parvas", label: "The 18 Parvas", icon: Scroll },
  { to: "/war", label: "Kurukshetra War", icon: Swords },
];

export function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(60% 55% at 50% 0%, color-mix(in oklch, var(--primary) 16%, transparent), transparent 70%)",
        }}
      />
      <div className="mx-auto flex max-w-7xl flex-col items-center px-6 pb-24 pt-20 text-center sm:pt-28">
        <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
          Itihasa · The Great Epic
        </p>

        <h1 className="devanagari font-display text-6xl font-bold leading-none text-primary sm:text-7xl md:text-8xl">
          महाभारत
        </h1>
        <p className="mt-5 font-display text-2xl font-semibold tracking-wide sm:text-3xl">
          The Great Epic of Bharata
        </p>
        <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
          A war between cousins for the throne of Hastinapura, and within it a
          dialogue on duty and the soul. Explore its characters, its eighteen
          books, the war of Kurukshetra, and the teachings of the Bhagavad Gita.
        </p>

        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <Button asChild size="lg" className="gap-2">
            <Link to="/characters">
              Meet the Characters <ArrowRight className="size-4" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link to="/gita">Read the Gita</Link>
          </Button>
        </div>

        <dl className="mt-16 grid w-full max-w-2xl grid-cols-3 divide-x divide-border rounded-xl border border-border bg-card">
          {stats.map((stat) => (
            <div key={stat.label} className="px-4 py-6 text-center">
              <dt className="sr-only">{stat.label}</dt>
              <dd>
                <span className="block font-display text-2xl font-bold text-primary sm:text-3xl">
                  {stat.value}
                </span>
                <span className="mt-1 block text-sm text-muted-foreground">
                  {stat.label}
                </span>
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-12 grid w-full max-w-3xl gap-3 sm:grid-cols-3">
          {quickLinks.map(({ to, label, icon: Icon }) => (
            <Link
              key={to}
              to={to}
              className="group flex items-center justify-between gap-3 rounded-lg border border-border bg-card px-4 py-3.5 text-left transition-colors hover:border-primary/50 hover:bg-primary/5"
            >
              <span className="flex items-center gap-2.5 font-medium">
                <Icon className="size-4 text-primary" />
                {label}
              </span>
              <ArrowRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
