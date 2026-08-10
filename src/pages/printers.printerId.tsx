import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowLeft, Check, Download, Minus, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { DownloadDialog } from "@/components/site/download-dialog";
import { PrinterCard } from "@/components/site/printer-card";
import {
  getPrinter,
  relatedPrinters,
  driverFileName,
  type Printer,
} from "@/lib/printers";

import { useHead } from "@/lib/seo";
import { NotFoundPage } from "@/pages/not-found";

export default function PrinterDetailRoute() {
  const { printerId } = useParams<{ printerId: string }>();
  const printer = printerId ? getPrinter(printerId) : undefined;

  if (!printer) return <NotFoundPage />;

  return <PrinterDetail printer={printer} />;
}

function PrinterDetail({ printer }: { printer: Printer }) {
  const [open, setOpen] = useState(false);
  const related = relatedPrinters(printer);

  const title = `${printer.brand} ${printer.model} Driver Download | DriverDeck`;
  const description = `Driver v${printer.driverVersion} for the ${printer.brand} ${printer.model} ${printer.type.toLowerCase()} printer, with supported operating systems and full specifications.`;
  useHead([
    { title },
    { name: "description", content: description },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
  ]);

  const specs: [string, string][] = [
    ["Type", printer.type],
    ["Output", printer.color ? "Color" : "Monochrome"],
    ["Print speed", `${printer.ppm} ppm`],
    ["Resolution", `${printer.dpi} dpi`],
    ["Duplex", printer.duplex ? "Automatic two-sided" : "Manual"],
    ["Released", String(printer.year)],
    ["Driver version", printer.driverVersion],
    ["Driver updated", printer.releaseDate],
    ["Package size", `${printer.driverSizeMb} MB`],
  ];

  return (
    <div>
      <div className="hero-aurora border-b border-border/60">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
          <Link
            to={`/brands/${printer.brandSlug}`}
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-3.5" /> All {printer.brand} printers
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 flex flex-wrap items-end justify-between gap-6"
          >
            <div>
              <p className="text-xs uppercase tracking-widest text-primary">
                {printer.brand}
              </p>
              <h1 className="mt-2 font-display text-3xl font-bold sm:text-5xl">
                {printer.model}
              </h1>
              <div className="mt-4 flex flex-wrap gap-1.5">
                <Badge variant="secondary">{printer.type}</Badge>
                <Badge variant="secondary">
                  {printer.color ? "Color" : "Mono"}
                </Badge>
                <Badge variant="secondary">{printer.ppm} ppm</Badge>
                <Badge variant="secondary">
                  Driver v{printer.driverVersion}
                </Badge>
              </div>
            </div>

            <div className="glass-panel w-full max-w-sm rounded-2xl p-6">
              <p className="text-xs uppercase tracking-widest text-muted-foreground">
                Recommended driver
              </p>
              <p className="mt-2 break-all font-display text-sm font-medium">
                {driverFileName(printer)}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                {printer.driverSizeMb} MB · updated {printer.releaseDate}
              </p>
              <Button
                size="lg"
                className="mt-5 w-full"
                onClick={() => setOpen(true)}
              >
                <Download className="size-4" /> Get driver
              </Button>
              <a
                href={printer.vendorDriverUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 flex items-center justify-center gap-1.5 text-xs text-muted-foreground transition-colors hover:text-foreground"
              >
                Go directly to {printer.brand} support{" "}
                <ExternalLink className="size-3" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-14 sm:px-6 lg:grid-cols-3">
        <section className="glass-panel rounded-2xl p-6 lg:col-span-2">
          <h2 className="font-display text-lg font-semibold">Specifications</h2>
          <dl className="mt-5 grid gap-x-8 gap-y-4 sm:grid-cols-2">
            {specs.map(([k, v]) => (
              <div
                key={k}
                className="flex items-baseline justify-between gap-4 border-b border-border/50 pb-3"
              >
                <dt className="text-sm text-muted-foreground">{k}</dt>
                <dd className="text-sm font-medium">{v}</dd>
              </div>
            ))}
          </dl>

          <h3 className="mt-8 font-display text-base font-semibold">
            Connectivity
          </h3>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {printer.connectivity.map((c) => (
              <Badge key={c} variant="outline">
                {c}
              </Badge>
            ))}
          </div>
        </section>

        <section className="glass-panel rounded-2xl p-6">
          <h2 className="font-display text-lg font-semibold">
            Operating systems
          </h2>
          <ul className="mt-4 grid gap-2.5">
            {printer.supportedOs.map((os) => (
              <li key={os} className="flex items-center gap-2 text-sm">
                <Check className="size-4 text-success" /> {os}
              </li>
            ))}
            {["Windows 7", "macOS 12 Monterey"]
              .filter((os) => !printer.supportedOs.includes(os))
              .map((os) => (
                <li
                  key={os}
                  className="flex items-center gap-2 text-sm text-muted-foreground"
                >
                  <Minus className="size-4" /> {os} — not supported
                </li>
              ))}
          </ul>

          <div className="mt-6 rounded-xl border border-border/60 p-4 text-xs text-muted-foreground">
            Stuck installing? Our{" "}
            <Link to="/support" className="text-primary hover:underline">
              technical support page
            </Link>{" "}
            walks through the common driver issues.
          </div>
        </section>
      </div>

      {related.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 pb-8 sm:px-6">
          <h2 className="font-display text-2xl font-semibold">
            More {printer.brand} printers
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((p, i) => (
              <PrinterCard key={p.id} printer={p} index={i} />
            ))}
          </div>
        </section>
      )}

      <DownloadDialog printer={printer} open={open} onOpenChange={setOpen} />
    </div>
  );
}
