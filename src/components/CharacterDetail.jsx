import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { factionStyles } from "@/data/characters";
import { cn } from "@/lib/utils";

function Field({ label, children }) {
  return (
    <div>
      <h4 className="font-display text-sm font-semibold uppercase tracking-wide text-primary">
        {label}
      </h4>
      <div className="mt-1.5 text-sm leading-relaxed text-foreground/90">
        {children}
      </div>
    </div>
  );
}

export function CharacterDetail({ character, open, onOpenChange }) {
  if (!character) return null;
  const factionVar = `var(--faction-${character.faction.toLowerCase()})`;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[88vh] gap-0 overflow-hidden p-0 sm:max-w-2xl">
        <DialogHeader className="space-y-0 border-b border-border p-6 text-left">
          <div className="flex items-center gap-4">
            <span
              className="grid size-14 shrink-0 place-items-center rounded-full font-display text-2xl font-bold"
              style={{
                backgroundColor: `color-mix(in oklch, ${factionVar} 14%, transparent)`,
                color: factionVar,
              }}
              aria-hidden
            >
              {character.avatar}
            </span>
            <div className="min-w-0">
              <DialogTitle className="font-display text-2xl">
                {character.name}
              </DialogTitle>
              <DialogDescription className="devanagari mt-0.5 text-base">
                {character.sanskritName} · {character.role}
              </DialogDescription>
            </div>
          </div>
          <div className="mt-4">
            <Badge
              variant="outline"
              className={cn("border font-medium", factionStyles[character.faction])}
            >
              {character.faction}
            </Badge>
          </div>
        </DialogHeader>

        <ScrollArea className="max-h-[60vh]">
          <div className="space-y-5 p-6">
            <Field label="Birth & Origin">{character.birthStory}</Field>
            <Separator />
            <Field label="Parentage">{character.parentage}</Field>
            <Separator />
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Weapons">
                <ul className="space-y-1">
                  {character.weapons.map((w) => (
                    <li key={w}>{w}</li>
                  ))}
                </ul>
              </Field>
              <Field label="Epithets">
                <div className="flex flex-wrap gap-1.5">
                  {character.epithets.map((e) => (
                    <span
                      key={e}
                      className="rounded-md bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground"
                    >
                      {e}
                    </span>
                  ))}
                </div>
              </Field>
            </div>
            <Separator />
            <Field label="Character Arc">{character.arc}</Field>
            <Separator />
            <Field label="Fate">{character.fate}</Field>
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
