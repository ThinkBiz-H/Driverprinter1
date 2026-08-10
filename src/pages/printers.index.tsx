import { useMemo, useState } from "react";

import { PrinterCard } from "@/components/site/printer-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { brands, printers, printerCount } from "@/lib/printers";
import { useHead } from "@/lib/seo";

const pageMeta = [
  { title: "All Printer Drivers — Browse 1,000+ Models | DriverDeck" },
  {
    name: "description",
    content:
      "Filter the full DriverDeck catalogue by brand and printer type to find your driver.",
  },
  { property: "og:title", content: "Browse all printer drivers | DriverDeck" },
  {
    property: "og:description",
    content:
      "Filter 1,000+ printer models by brand and type and jump to the official driver.",
  },
];

const types = [
  "All",
  "Laser",
  "Inkjet",
  "All-in-One",
  "Photo",
  "Label",
  "Large Format",
  "Dot Matrix",
];

function PrintersPage() {
  useHead(pageMeta);

  const [brand, setBrand] = useState("all");
  const [type, setType] = useState("All");
  const [query, setQuery] = useState("");
  const [visible, setVisible] = useState(24);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return printers.filter(
      (p) =>
        (brand === "all" || p.brandSlug === brand) &&
        (type === "All" || p.type === type) &&
        (!q || `${p.brand} ${p.model}`.toLowerCase().includes(q)),
    );
  }, [brand, type, query]);

  const shown = filtered.slice(0, visible);

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
      <header>
        <h1 className="font-display text-3xl font-bold sm:text-4xl">
          All printers
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          {filtered.length.toLocaleString()} of {printerCount.toLocaleString()}{" "}
          models match your filters.
        </p>
      </header>

      <div className="glass-panel mt-8 rounded-2xl p-5">
        <Input
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setVisible(24);
          }}
          placeholder="Filter by model name…"
          aria-label="Filter by model name"
          className="bg-transparent"
        />

        <div className="mt-4 flex flex-wrap gap-2">
          <FilterChip active={brand === "all"} onClick={() => setBrand("all")}>
            All brands
          </FilterChip>
          {brands.map((b) => (
            <FilterChip
              key={b.slug}
              active={brand === b.slug}
              onClick={() => {
                setBrand(b.slug);
                setVisible(24);
              }}
            >
              {b.name}
            </FilterChip>
          ))}
        </div>

        <div className="mt-3 flex flex-wrap gap-2">
          {types.map((t) => (
            <FilterChip
              key={t}
              active={type === t}
              onClick={() => {
                setType(t);
                setVisible(24);
              }}
            >
              {t}
            </FilterChip>
          ))}
        </div>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {shown.map((p, i) => (
          <PrinterCard key={p.id} printer={p} index={i % 12} />
        ))}
      </div>

      {shown.length === 0 && (
        <p className="mt-16 text-center text-sm text-muted-foreground">
          No printers match those filters. Try clearing the model filter.
        </p>
      )}

      {visible < filtered.length && (
        <div className="mt-10 flex justify-center">
          <Button
            variant="secondary"
            size="lg"
            onClick={() => setVisible((v) => v + 24)}
          >
            Load more ({filtered.length - visible} remaining)
          </Button>
        </div>
      )}
    </div>
  );
}

function FilterChip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      aria-pressed={active}
      className={
        active
          ? "rounded-full bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground"
          : "rounded-full border border-border px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:text-foreground"
      }
    >
      {children}
    </button>
  );
}

export default PrintersPage;
