import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { Search, CornerDownLeft } from "lucide-react";
import { searchPrinters, printerCount, type Printer } from "@/lib/printers";
import { cn } from "@/lib/utils";

export function PrinterSearch({ size = "lg" }: { size?: "lg" | "sm" }) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const boxRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  const results: Printer[] = useMemo(() => searchPrinters(query, 100), [query]);

  useEffect(() => setActive(0), [query]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (!boxRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  const go = (p: Printer) => {
    setOpen(false);
    setQuery("");
    navigate(`/printers/${p.id}`);
  };

  return (
    <div ref={boxRef} className="relative w-full">
      <div
        className={cn(
          "glass-panel flex items-center gap-3 rounded-2xl transition-shadow",
          size === "lg" ? "px-5 py-4" : "px-4 py-2.5",
          open && results.length > 0 && "rounded-b-none",
        )}
      >
        <Search
          className={cn(
            "shrink-0 text-primary",
            size === "lg" ? "size-5" : "size-4",
          )}
        />
        <input
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={(e) => {
            if (!results.length) return;
            if (e.key === "ArrowDown") {
              e.preventDefault();
              setActive((a) => (a + 1) % results.length);
            } else if (e.key === "ArrowUp") {
              e.preventDefault();
              setActive((a) => (a - 1 + results.length) % results.length);
            } else if (e.key === "Enter") {
              e.preventDefault();
              const hit = results[active];
              if (hit) go(hit);
            } else if (e.key === "Escape") {
              setOpen(false);
            }
          }}
          placeholder={`Search ${printerCount.toLocaleString()} printer models…`}
          aria-label="Search printer models"
          className={cn(
            "w-full bg-transparent text-foreground placeholder:text-muted-foreground focus:outline-none",
            size === "lg" ? "text-base" : "text-sm",
          )}
        />
        {size === "lg" && (
          <kbd className="hidden items-center gap-1 rounded-md border border-border px-2 py-1 text-[11px] text-muted-foreground sm:flex">
            <CornerDownLeft className="size-3" /> Enter
          </kbd>
        )}
      </div>

      <AnimatePresence>
        {open && results.length > 0 && (
          <motion.ul
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="glass-panel absolute z-50 w-full max-h-[450px] overflow-y-auto overflow-x-hidden rounded-b-2xl rounded-t-none border-t-0 py-2 scrollbar-thin"
          >
            {results.map((p, i) => (
              <li key={p.id}>
                <Link
                  to={`/printers/${p.id}`}
                  onClick={() => {
                    setOpen(false);
                    setQuery("");
                  }}
                  onMouseEnter={() => setActive(i)}
                  className={cn(
                    "flex items-center justify-between gap-4 px-5 py-3 text-sm transition-colors",
                    i === active
                      ? "bg-accent text-accent-foreground"
                      : "text-foreground",
                  )}
                >
                  <span className="truncate">
                    <span className="text-muted-foreground">{p.brand}</span>{" "}
                    <span className="font-medium">{p.model}</span>
                  </span>
                  <span className="shrink-0 text-xs text-muted-foreground">
                    {p.type} · v{p.driverVersion}
                  </span>
                </Link>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
