import { useMemo, useState } from "react";
import { Search, UserRound, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { CharacterCard } from "@/components/CharacterCard";
import { CharacterDetail } from "@/components/CharacterDetail";
import { characters, FACTIONS } from "@/data/characters";
import { cn } from "@/lib/utils";

const filters = ["All", ...FACTIONS];

export function CharacterGrid() {
  const [query, setQuery] = useState("");
  const [faction, setFaction] = useState("All");
  const [active, setActive] = useState(null);
  const [open, setOpen] = useState(false);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return characters.filter((c) => {
      const matchesFaction = faction === "All" || c.faction === faction;
      const matchesQuery =
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.role.toLowerCase().includes(q) ||
        c.epithets.some((e) => e.toLowerCase().includes(q));
      return matchesFaction && matchesQuery;
    });
  }, [query, faction]);

  const handleSelect = (character) => {
    setActive(character);
    setOpen(true);
  };

  return (
    <div>
      <div className="flex flex-col gap-4">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name, role, or epithet…"
            className="h-11 pl-10 pr-10"
            aria-label="Search characters"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <X className="size-4" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap gap-2">
          {filters.map((f) => {
            const selected = faction === f;
            return (
              <button
                key={f}
                type="button"
                onClick={() => setFaction(f)}
                aria-pressed={selected}
                className={cn(
                  "rounded-full border px-4 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                  selected
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground",
                )}
              >
                {f}
              </button>
            );
          })}
        </div>
      </div>

      <p className="mt-6 text-sm text-muted-foreground">
        {results.length} {results.length === 1 ? "character" : "characters"}
      </p>

      {results.length > 0 ? (
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((character) => (
            <CharacterCard
              key={character.id}
              character={character}
              onSelect={handleSelect}
            />
          ))}
        </div>
      ) : (
        <div className="mt-4 flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-card/50 px-6 py-16 text-center">
          <span className="grid size-12 place-items-center rounded-full bg-muted text-muted-foreground">
            <UserRound className="size-6" />
          </span>
          <h3 className="mt-4 font-display text-lg font-semibold">
            No characters found
          </h3>
          <p className="mt-1.5 max-w-sm text-sm text-muted-foreground">
            No one matches your search. Try a different name or clear the filters.
          </p>
          <Button
            variant="outline"
            className="mt-5"
            onClick={() => {
              setQuery("");
              setFaction("All");
            }}
          >
            Reset filters
          </Button>
        </div>
      )}

      <CharacterDetail character={active} open={open} onOpenChange={setOpen} />
    </div>
  );
}
