import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, Printer as PrinterIcon, X } from "lucide-react";
import { ThemeToggle } from "./theme-toggle";
import { PrinterSearch } from "./printer-search";
import { Button } from "@/components/ui/button";

const links = [
  { to: "/printers", label: "Printers" },
  { to: "/brands", label: "Brands" },
  { to: "/faq", label: "FAQ" },
  { to: "/support", label: "Contact Us" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3 sm:px-6">
        <Link to="/" className="flex shrink-0 items-center gap-2">
          <span className="glow-ring flex size-9 items-center justify-center rounded-xl bg-primary/15">
            <PrinterIcon className="size-4 text-primary" />
          </span>
          <span className="font-display text-lg font-semibold tracking-tight">
            DriverDeck
          </span>
        </Link>

        <div className="mx-auto hidden w-full max-w-md lg:block">
          <PrinterSearch size="sm" />
        </div>

        <nav className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                isActive
                  ? "rounded-lg px-3 py-2 text-sm transition-colors hover:bg-accent hover:text-accent-foreground text-foreground font-medium"
                  : "rounded-lg px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-1 md:ml-0">
          <ThemeToggle />
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            aria-label="Toggle menu"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X className="size-4" /> : <Menu className="size-4" />}
          </Button>
        </div>
      </div>

      {open && (
        <div className="border-t border-border/60 px-4 py-3 md:hidden">
          <PrinterSearch size="sm" />
          <nav className="mt-3 grid gap-1">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2 text-sm text-muted-foreground hover:bg-accent hover:text-accent-foreground"
              >
                {l.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
