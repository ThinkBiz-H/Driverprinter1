import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowRight, Cpu, ShieldCheck, Sparkles } from "lucide-react";
import { PrinterSearch } from "@/components/site/printer-search";
import { PrinterCard } from "@/components/site/printer-card";
import { Button } from "@/components/ui/button";
import { brands, popularPrinters, printerCount } from "@/lib/printers";
import { useHead } from "@/lib/seo";

const pageMeta = [
  { title: "DriverDeck — Find Printer Drivers for 1,000+ Models" },
  {
    name: "description",
    content:
      "Search 1,000+ printer models from HP, Canon, Epson, Brother and more, and jump straight to the official driver download.",
  },
  { property: "og:title", content: "DriverDeck — Printer Driver Finder" },
  {
    property: "og:description",
    content:
      "Search 1,000+ printer models and get the official manufacturer driver in two clicks.",
  },
];

const features = [
  {
    icon: Sparkles,
    title: "Instant model matching",
    body: "Type any part of a model name and the catalogue narrows as you type — no dropdown mazes.",
  },
  {
    icon: ShieldCheck,
    title: "Official sources only",
    body: "Every download hands off to the manufacturer's own support page. We never host binaries.",
  },
  {
    icon: Cpu,
    title: "Full spec sheets",
    body: "Supported operating systems, connectivity, duplex, resolution and driver version at a glance.",
  },
];

function Index() {
  useHead(pageMeta);

  return (
    <div>
      <section className="hero-aurora relative overflow-hidden">
        <div className="grid-noise absolute inset-0 opacity-40" aria-hidden />
        <div className="relative mx-auto max-w-4xl px-4 py-24 text-center sm:px-6 sm:py-32">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-card/60 px-4 py-1.5 text-xs uppercase tracking-widest text-muted-foreground"
          >
            {printerCount.toLocaleString()} models · {brands.length} brands
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.6,
              delay: 0.06,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-6 text-balance text-4xl font-bold leading-[1.05] sm:text-6xl"
          >
            The fastest way to the{" "}
            <span className="text-gradient">right printer driver</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="mx-auto mt-5 max-w-xl text-pretty text-base text-muted-foreground sm:text-lg"
          >
            Search by model, check compatibility, and go straight to the
            manufacturer's official download.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.18 }}
            className="mx-auto mt-10 max-w-2xl"
          >
            <PrinterSearch />
            <div className="mt-4 flex flex-wrap justify-center gap-2 text-xs text-muted-foreground">
              <span>Try:</span>
              {["LaserJet", "PIXMA", "EcoTank", "bizhub"].map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-border/70 px-2.5 py-1"
                >
                  {t}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-4 md:grid-cols-3">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="glass-panel rounded-2xl p-6"
            >
              <span className="flex size-10 items-center justify-center rounded-xl bg-primary/12 text-primary">
                <f.icon className="size-5" />
              </span>
              <h2 className="mt-4 font-display text-lg font-semibold">
                {f.title}
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">{f.body}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-24 max-w-7xl px-4 sm:px-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-semibold sm:text-3xl">
              Most searched printers
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              The models people look up the most across the catalogue.
            </p>
          </div>
          <Button asChild variant="ghost">
            <Link to="/printers">
              Browse all <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {popularPrinters.map((p, i) => (
            <PrinterCard key={p.id} printer={p} index={i} />
          ))}
        </div>
      </section>

      <section className="mx-auto mt-24 max-w-7xl px-4 sm:px-6">
        <h2 className="font-display text-2xl font-semibold sm:text-3xl">
          Browse by brand
        </h2>
        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
          {brands.map((b, i) => (
            <motion.div
              key={b.slug}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: Math.min(i * 0.03, 0.3) }}
            >
              <Link
                to={`/brands/${b.slug}`}
                className="glass-panel flex h-20 items-center justify-center rounded-2xl px-3 text-center text-sm font-medium transition-colors hover:text-primary"
              >
                {b.name}
              </Link>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Index;
