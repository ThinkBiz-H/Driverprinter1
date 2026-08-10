import data from "@/data/printers.json";

export type Printer = {
  id: string;
  brand: string;
  brandSlug: string;
  model: string;
  family: string;
  type: string;
  color: boolean;
  year: number;
  ppm: number;
  dpi: string;
  duplex: boolean;
  connectivity: string[];
  supportedOs: string[];
  driverVersion: string;
  driverSizeMb: number;
  releaseDate: string;
  vendorDriverUrl: string;
  popularity: number;
};

export type Brand = {
  name: string;
  slug: string;
  site: string;
  families: string[];
};

export const printers = data.printers as Printer[];
export const brands = data.brands as Brand[];

export const printerCount = printers.length;

export function getPrinter(id: string): Printer | undefined {
  return printers.find((p) => p.id === id);
}

export function getBrand(slug: string): Brand | undefined {
  return brands.find((b) => b.slug === slug);
}

export function printersByBrand(slug: string): Printer[] {
  return printers.filter((p) => p.brandSlug === slug);
}

export function brandCount(slug: string): number {
  return printersByBrand(slug).length;
}

export const popularPrinters = [...printers]
  .sort((a, b) => b.popularity - a.popularity)
  .slice(0, 8);

export function searchPrinters(query: string, limit = 24): Printer[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const terms = q.split(/\s+/);
  const scored: { p: Printer; score: number }[] = [];

  for (const p of printers) {
    const haystack = `${p.brand} ${p.model} ${p.type}`.toLowerCase();
    if (!terms.every((t) => haystack.includes(t))) continue;
    let score = p.popularity / 100;
    if (haystack.startsWith(q)) score += 3;
    if (p.model.toLowerCase().includes(q)) score += 2;
    scored.push({ p, score });
  }

  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((s) => s.p);
}

export function relatedPrinters(printer: Printer, limit = 4): Printer[] {
  return printers
    .filter(
      (p) =>
        p.id !== printer.id &&
        p.brandSlug === printer.brandSlug &&
        p.family === printer.family,
    )
    .slice(0, limit)
    .concat(
      printers
        .filter((p) => p.id !== printer.id && p.brandSlug === printer.brandSlug)
        .slice(0, limit),
    )
    .filter((p, i, arr) => arr.findIndex((x) => x.id === p.id) === i)
    .slice(0, limit);
}

export function driverFileName(printer: Printer): string {
  return `${printer.brandSlug}-${printer.model.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-v${printer.driverVersion}.zip`;
}
