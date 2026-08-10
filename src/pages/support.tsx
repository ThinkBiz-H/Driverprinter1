import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { BookOpen, MessageSquare, Network, Wrench } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useHead } from "@/lib/seo";

const pageMeta = [
  { title: "Technical Support — Printer Driver Troubleshooting | DriverDeck" },
  {
    name: "description",
    content:
      "Self-serve troubleshooting for printer driver installs, network setup and print-queue problems, plus how to reach your manufacturer.",
  },
  { property: "og:title", content: "Technical support | DriverDeck" },
  {
    property: "og:description",
    content:
      "Troubleshoot driver installs, offline printers and print-queue errors step by step.",
  },
];

const guides = [
  {
    icon: Wrench,
    title: "Driver install fails",
    steps: [
      "Uninstall the previous driver from Apps & Features (Windows) or the vendor uninstaller (macOS).",
      "Reboot, then run the installer as administrator.",
      "Disconnect the USB cable until the installer asks for it.",
    ],
  },
  {
    icon: Network,
    title: "Printer shows as offline",
    steps: [
      "Confirm the printer and computer are on the same network — not a guest SSID.",
      "Print a network configuration page and check the IP address.",
      "Re-add the printer using that IP instead of the discovered name.",
    ],
  },
  {
    icon: BookOpen,
    title: "Print jobs stuck in queue",
    steps: [
      "Cancel all documents in the queue.",
      "Restart the Print Spooler service (Windows) or reset the printing system (macOS).",
      "Send a single test page before resubmitting the batch.",
    ],
  },
  {
    icon: MessageSquare,
    title: "Scanning not available",
    steps: [
      "Install the full feature package, not the basic print-only driver.",
      "Check the scanner is enabled in the printer's embedded web interface.",
      "On macOS, remove and re-add the device so the scan capability is registered.",
    ],
  },
];

function SupportPage() {
  useHead(pageMeta);

  return (
    <div>
      <div className="hero-aurora border-b border-border/60">
        <div className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6">
          <h1 className="font-display text-3xl font-bold sm:text-5xl">
            Technical support
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-sm text-muted-foreground sm:text-base">
            Self-serve troubleshooting for the driver problems people hit most.
            Nothing here will ask you to call a number or hand over remote
            access.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
        <div className="grid gap-4 md:grid-cols-2">
          {guides.map((g, i) => (
            <motion.section
              key={g.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: i * 0.06 }}
              className="glass-panel rounded-2xl p-6"
            >
              <span className="flex size-10 items-center justify-center rounded-xl bg-primary/12 text-primary">
                <g.icon className="size-5" />
              </span>
              <h2 className="mt-4 font-display text-lg font-semibold">
                {g.title}
              </h2>
              <ol className="mt-3 grid gap-2 text-sm text-muted-foreground">
                {g.steps.map((s, n) => (
                  <li key={s} className="flex gap-3">
                    <span className="font-display text-primary">{n + 1}</span>
                    <span>{s}</span>
                  </li>
                ))}
              </ol>
            </motion.section>
          ))}
        </div>

        <section className="glass-panel mt-8 rounded-2xl p-8 text-center">
          <h2 className="font-display text-xl font-semibold">
            Need the manufacturer?
          </h2>
          <p className="mx-auto mt-2 max-w-lg text-sm text-muted-foreground">
            For warranty, hardware faults or firmware issues, contact your
            printer's manufacturer directly. Every brand page links to its
            official support site.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            <Button asChild>
              <Link to="/brands">Find your brand</Link>
            </Button>
            <Button asChild variant="secondary">
              <Link to="/faq">Read the FAQ</Link>
            </Button>
          </div>
        </section>

        <p className="mt-8 text-center text-xs text-muted-foreground">
          Beware of "support" sites that pop up a stalled download and a phone
          number — that is a common tech-support scam pattern. Official drivers
          always come from the manufacturer.
        </p>
      </div>
    </div>
  );
}

export default SupportPage;
