import { Link } from "react-router-dom";
import { Printer as PrinterIcon } from "lucide-react";
import { brands, printerCount } from "@/lib/printers";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border/60 bg-surface/60">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex size-8 items-center justify-center rounded-lg bg-primary/15">
              <PrinterIcon className="size-4 text-primary" />
            </span>
            <span className="font-display text-base font-semibold">
              DriverDeck
            </span>
          </div>
          <p className="mt-3 max-w-xs text-sm text-muted-foreground">
            A demo driver catalogue for {printerCount.toLocaleString()} printer
            models. Every download links to the manufacturer's own official
            driver page.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold">Browse</h3>
          <ul className="mt-3 grid gap-2 text-sm text-muted-foreground">
            <li>
              <Link to="/printers" className="hover:text-foreground">
                All printers
              </Link>
            </li>
            <li>
              <Link to="/brands" className="hover:text-foreground">
                All brands
              </Link>
            </li>
            <li>
              <Link to="/faq" className="hover:text-foreground">
                FAQ
              </Link>
            </li>
            <li>
              <Link to="/support" className="hover:text-foreground">
                Contact Us
              </Link>
            </li>
          </ul>
        </div>

        <div className="md:col-span-2">
          <h3 className="text-sm font-semibold">Popular brands</h3>
          <ul className="mt-3 grid grid-cols-2 gap-2 text-sm text-muted-foreground sm:grid-cols-3">
            {brands.slice(0, 12).map((b) => (
              <li key={b.slug}>
                <Link
                  to={`/brands/${b.slug}`}
                  className="hover:text-foreground"
                >
                  {b.name} drivers
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-border/60 px-4 py-5 text-center text-xs text-muted-foreground sm:px-6">
        DriverDeck is a demo project. Printer specifications and driver versions
        shown here are sample data; downloads redirect to official manufacturer
        support sites.
      </div>
    </footer>
  );
}
