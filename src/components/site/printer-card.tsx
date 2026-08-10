import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowRight, Droplets, Zap } from "lucide-react";
import type { Printer } from "@/lib/printers";
import { Badge } from "@/components/ui/badge";

export function PrinterCard({
  printer,
  index = 0,
}: {
  printer: Printer;
  index?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: 0.45,
        delay: Math.min(index * 0.04, 0.3),
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <Link
        to={`/printers/${printer.id}`}
        className="group glass-panel flex h-full flex-col rounded-2xl p-5 transition-transform duration-300 hover:-translate-y-1"
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-widest text-primary">
              {printer.brand}
            </p>
            <h3 className="mt-1 font-display text-lg font-semibold leading-tight">
              {printer.model}
            </h3>
          </div>
          <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary/12 text-primary">
            {printer.type === "Inkjet" || printer.type === "Photo" ? (
              <Droplets className="size-4" />
            ) : (
              <Zap className="size-4" />
            )}
          </span>
        </div>

        <div className="mt-4 flex flex-wrap gap-1.5">
          <Badge variant="secondary">{printer.type}</Badge>
          <Badge variant="secondary">{printer.color ? "Color" : "Mono"}</Badge>
          <Badge variant="secondary">{printer.ppm} ppm</Badge>
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-border/60 pt-4 text-xs text-muted-foreground">
          <span>Driver v{printer.driverVersion}</span>
          <span className="flex items-center gap-1 text-primary opacity-0 transition-opacity group-hover:opacity-100">
            View drivers <ArrowRight className="size-3" />
          </span>
        </div>
      </Link>
    </motion.div>
  );
}
