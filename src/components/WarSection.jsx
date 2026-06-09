import { Crown, Shield, Swords } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { armies, warDays, warSummary } from "@/data/war";

function ArmyColumn({ army, side }) {
  return (
    <div
      className="rounded-xl border border-border bg-card p-6"
      style={{ borderTopColor: army.color, borderTopWidth: 3 }}
    >
      <div className="flex items-center gap-2.5">
        <Shield className="size-5" style={{ color: army.color }} />
        <h3 className="font-display text-xl font-semibold">{army.name}</h3>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <Badge
          variant="outline"
          className="border font-medium"
          style={{
            color: army.color,
            borderColor: `color-mix(in oklch, ${army.color} 30%, transparent)`,
            backgroundColor: `color-mix(in oklch, ${army.color} 10%, transparent)`,
          }}
        >
          {army.akshauhinis} Akshauhinis
        </Badge>
        <span className="text-xs text-muted-foreground">
          {side === "pandava" ? "~1.5 million troops" : "~2.4 million troops"}
        </span>
      </div>

      <dl className="mt-5 space-y-3 text-sm">
        <div>
          <dt className="font-medium text-muted-foreground">Supreme Commander</dt>
          <dd className="mt-0.5 font-display font-semibold">
            {army.supremeCommander}
          </dd>
        </div>
        <div>
          <dt className="font-medium text-muted-foreground">Charioteer</dt>
          <dd className="mt-0.5 font-display font-semibold">{army.charioteer}</dd>
        </div>
      </dl>

      <h4 className="mt-6 font-display text-sm font-semibold uppercase tracking-wide text-primary">
        Hero Warriors
      </h4>
      <ul className="mt-3 space-y-2.5">
        {army.warriors.map((warrior) => (
          <li key={warrior.name} className="flex flex-col gap-0.5">
            <span className="font-display font-semibold leading-tight">
              {warrior.name}
            </span>
            <span className="text-sm leading-snug text-muted-foreground">
              {warrior.note}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function WarSection() {
  return (
    <div className="space-y-16">
      <div className="grid gap-6 lg:grid-cols-2">
        <ArmyColumn army={armies.pandava} side="pandava" />
        <ArmyColumn army={armies.kaurava} side="kaurava" />
      </div>

      <div>
        <div className="mb-8 flex items-center gap-3">
          <span className="grid size-10 place-items-center rounded-lg bg-primary/10 text-primary">
            <Swords className="size-5" />
          </span>
          <div>
            <h2 className="font-display text-2xl font-semibold">
              The Eighteen Days
            </h2>
            <p className="text-sm text-muted-foreground">
              A day-by-day chronicle of the war at Kurukshetra
            </p>
          </div>
        </div>

        <ol className="relative space-y-4 before:absolute before:left-[1.375rem] before:top-2 before:bottom-2 before:w-px before:bg-border">
          {warDays.map((day) => (
            <li key={day.day} className="relative flex gap-5">
              <span className="z-10 grid size-11 shrink-0 place-items-center rounded-full border border-border bg-card font-display text-sm font-bold text-primary">
                {day.day}
              </span>
              <div className="flex-1 rounded-xl border border-border bg-card p-4">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-medium">
                  <span
                    className="inline-flex items-center gap-1.5"
                    style={{ color: "var(--faction-pandava)" }}
                  >
                    <Crown className="size-3.5" />
                    {day.pandavaCommander}
                  </span>
                  <span
                    className="inline-flex items-center gap-1.5"
                    style={{ color: "var(--faction-kaurava)" }}
                  >
                    <Crown className="size-3.5" />
                    {day.kauravaCommander}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-foreground/90">
                  {day.keyEvent}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <div className="rounded-xl border border-border bg-card p-6 sm:p-8">
        <h2 className="font-display text-xl font-semibold">Outcome</h2>
        <p className="mt-3 max-w-3xl text-pretty leading-relaxed text-foreground/90">
          {warSummary.outcome}
        </p>
        <p className="mt-4 text-sm text-muted-foreground">
          {warSummary.totalAkshauhinis} akshauhinis took the field across{" "}
          {warSummary.duration}, of which only a handful of warriors survived.
        </p>
      </div>
    </div>
  );
}
