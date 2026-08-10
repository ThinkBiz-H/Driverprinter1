import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { brands, brandCount, printerCount } from "@/lib/printers";
import { useHead } from "@/lib/seo";

const pageMeta = [
  { title: "Printer Brands — Driver Downloads by Manufacturer | DriverDeck" },
  {
    name: "description",
    content:
      "Pick your manufacturer — HP, Canon, Epson, Brother, Xerox and more — and browse every supported printer model.",
  },
  {
    property: "og:title",
    content: "Printer driver downloads by brand | DriverDeck",
  },
  {
    property: "og:description",
    content:
      "Browse driver downloads for 16 printer manufacturers and 1,000+ models.",
  },
];

function BrandsPage() {
  useHead(pageMeta);

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
      <h1 className="font-display text-3xl font-bold sm:text-4xl">
        Printer brands
      </h1>
      <p className="mt-2 max-w-xl text-sm text-muted-foreground">
        {brands.length} manufacturers, {printerCount.toLocaleString()} models.
        Each brand page links to that manufacturer's official driver library.
      </p>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {brands.map((b, i) => (
          <motion.div
            key={b.slug}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: Math.min(i * 0.04, 0.3) }}
          >
            <Link
              to={`/brands/${b.slug}`}
              className="glass-panel flex h-full flex-col rounded-2xl p-6 transition-transform duration-300 hover:-translate-y-1"
            >
              <h2 className="font-display text-xl font-semibold">{b.name}</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                {brandCount(b.slug)} models · {b.families.length} product
                families
              </p>
              <p className="mt-4 text-xs text-muted-foreground">
                {b.families.slice(0, 4).join(" · ")}
              </p>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default BrandsPage;
