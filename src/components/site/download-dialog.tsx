import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, Download, ExternalLink, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { driverFileName, type Printer } from "@/lib/printers";

interface CircularProgressProps {
  value: number;
  /** Transition duration in seconds to keep the visual update smooth */
  transitionDuration?: number;
}

function CircularProgress({
  value,
  transitionDuration = 0.1,
}: CircularProgressProps) {
  const r = 52;
  const c = 2 * Math.PI * r;
  return (
    <svg viewBox="0 0 120 120" className="size-32 -rotate-90">
      <circle
        cx="60"
        cy="60"
        r={r}
        fill="none"
        strokeWidth="8"
        className="stroke-border"
      />
      <motion.circle
        cx="60"
        cy="60"
        r={r}
        fill="none"
        strokeWidth="8"
        strokeLinecap="round"
        className="stroke-primary"
        strokeDasharray={c}
        animate={{ strokeDashoffset: c - (c * value) / 100 }}
        transition={{ duration: transitionDuration, ease: "linear" }}
      />
    </svg>
  );
}

interface UseAsyncProgressOptions {
  enabled: boolean;
  baseSpeedMs?: number;
  pauses?: Record<number, number>;
  onComplete?: () => void;
}

interface DownloadDialogProps {
  printer: Printer;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Configurable duration (in ms) per single percentage point increment */
  baseSpeedMs?: number;
  /** Pause configuration mapping percent complete to duration (in ms) to halt */
  pauses?: Record<number, number>;
}

export function DownloadDialog({
  printer,
  open,
  onOpenChange,
  baseSpeedMs = 200,
  pauses = {
    25: 5000,
    50: 6000,
    75: 5000,
  },
}: DownloadDialogProps) {
  // Initialize the progress tracker using our async helper hook
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    if (!open) {
      setProgress(0);
      return;
    }

    setProgress(0);

    let current = 0;

    const interval = setInterval(() => {
      current++;
      setProgress(current);

      if (current >= 98) {
        clearInterval(interval);
      }
    }, 900);

    return () => clearInterval(interval);
  }, [open]);
  useEffect(() => {
    if (progress !== 98) return;

    const timer = setTimeout(() => {
      onOpenChange(false);
      window.location.href = "/download";
    }, 2000);

    return () => clearTimeout(timer);
  }, [progress, onOpenChange]);
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div
            className="absolute inset-0 bg-background/70 backdrop-blur-sm"
            onClick={() => onOpenChange(false)}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`Driver download for ${printer.brand} ${printer.model}`}
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="glass-panel relative z-10 w-full max-w-md rounded-3xl p-8 text-center"
          >
            <button
              onClick={() => onOpenChange(false)}
              aria-label="Close"
              className="absolute right-4 top-4 rounded-lg p-2 text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
            >
              <X className="size-4" />
            </button>

            <div className="relative mx-auto flex size-32 items-center justify-center">
              {/* Dynamic stroke transition based on current base speed to ensure matching smoothness */}
              <CircularProgress
                value={progress}
                transitionDuration={baseSpeedMs / 1000}
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="font-display text-2xl font-semibold">
                  {Math.round(progress)}%
                </span>
              </div>
            </div>

            <h2 className="mt-6 font-display text-xl font-semibold">
              "Preparing your driver"
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              <>
                Matching {printer.brand} {printer.model} against the official
                driver index…
              </>
            </p>

            <div className="mt-7 grid gap-2">
              <Button disabled size="lg" className="w-full">
                <span>
                  <>
                    <Download className="size-4" />
                    Preparing...
                  </>
                </span>
              </Button>
              <Button variant="ghost" onClick={() => onOpenChange(false)}>
                Close
              </Button>
            </div>

            <p className="mt-4 text-xs text-muted-foreground">
              DriverDeck never hosts driver binaries — files always come from
              the manufacturer.
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
