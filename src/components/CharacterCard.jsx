import { Badge } from "@/components/ui/badge";
import { factionStyles } from "@/data/characters";
import { cn } from "@/lib/utils";

export function CharacterCard({ character, onSelect }) {
  return (
    <button
      type="button"
      onClick={() => onSelect(character)}
      className="group flex w-full flex-col items-start gap-4 rounded-xl border border-border bg-card p-5 text-left transition-all hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-[0_8px_24px_-12px_color-mix(in_oklch,var(--primary)_40%,transparent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
    >
      <div className="flex w-full items-start justify-between gap-3">
        <span
          className="grid size-12 shrink-0 place-items-center rounded-full font-display text-xl font-bold"
          style={{
            backgroundColor: `color-mix(in oklch, var(--faction-${character.faction.toLowerCase()}) 14%, transparent)`,
            color: `var(--faction-${character.faction.toLowerCase()})`,
          }}
          aria-hidden
        >
          {character.avatar}
        </span>
        <Badge
          variant="outline"
          className={cn("border font-medium", factionStyles[character.faction])}
        >
          {character.faction}
        </Badge>
      </div>

      <div>
        <h3 className="font-display text-lg font-semibold leading-tight">
          {character.name}
        </h3>
        <p className="devanagari mt-0.5 text-sm text-muted-foreground">
          {character.sanskritName}
        </p>
      </div>

      <p className="text-sm leading-snug text-muted-foreground">
        {character.role}
      </p>
    </button>
  );
}
