import { useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import { ExternalLink } from "lucide-react";
import { PrinterCard } from "@/components/site/printer-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  getBrand,
  printersByBrand,
  type Brand,
  type Printer,
} from "@/lib/printers";

import { useHead } from "@/lib/seo";
import { NotFoundPage } from "@/pages/not-found";

export default function BrandPageRoute() {
  const { brandSlug } = useParams<{ brandSlug: string }>();
  const brand = brandSlug ? getBrand(brandSlug) : undefined;

  if (!brand) return <NotFoundPage />;

  return <BrandPage brand={brand} models={printersByBrand(brand.slug)} />;
}

function BrandPage({ brand, models }: { brand: Brand; models: Printer[] }) {
  const [query, setQuery] = useState("");
  const [visible, setVisible] = useState(24);

  const title = `${brand.name} Printer Drivers — ${models.length} Models | DriverDeck`;
  const description = `Browse driver downloads for ${models.length} ${brand.name} printer models, with links to ${brand.name}'s official support downloads.`;
  useHead([
    { title },
    { name: "description", content: description },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
  ]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q ? models.filter((m) => m.model.toLowerCase().includes(q)) : models;
  }, [models, query]);

  return (
    <div>
      <div className="hero-aurora border-b border-border/60">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
          <p className="text-xs uppercase tracking-widest text-primary">
            Brand
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold sm:text-5xl">
            {brand.name} printer drivers
          </h1>
          <p className="mt-3 max-w-xl text-sm text-muted-foreground">
            {models.length} models across {brand.families.join(", ")}.
          </p>
          <Button asChild variant="secondary" className="mt-6">
            <a href={brand.site} target="_blank" rel="noopener noreferrer">
              {brand.name} official support <ExternalLink className="size-4" />
            </a>
          </Button>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <Input
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setVisible(24);
          }}
          placeholder={`Filter ${brand.name} models…`}
          aria-label={`Filter ${brand.name} models`}
          className="max-w-md"
        />

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.slice(0, visible).map((p, i) => (
            <PrinterCard key={p.id} printer={p} index={i % 12} />
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="mt-16 text-center text-sm text-muted-foreground">
            No models match that filter.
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
    </div>
  );
}
