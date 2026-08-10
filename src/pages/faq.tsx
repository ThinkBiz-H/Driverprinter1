import { Link } from "react-router-dom";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useHead } from "@/lib/seo";

const pageMeta = [
  { title: "Printer Driver FAQ — Installation & Compatibility | DriverDeck" },
  {
    name: "description",
    content:
      "Answers to common printer driver questions: where drivers come from, install steps, compatibility and troubleshooting.",
  },
  { property: "og:title", content: "Printer driver FAQ | DriverDeck" },
  {
    property: "og:description",
    content:
      "Common questions about finding, installing and troubleshooting printer drivers.",
  },
];

const faqs = [
  {
    q: "Where do the driver downloads actually come from?",
    a: "DriverDeck never hosts driver binaries. When you start a download we match your model to the manufacturer's official driver library and hand you off to their support page — HP, Canon, Epson, Brother and so on.",
  },
  {
    q: "Is this a real driver catalogue?",
    a: "The specifications and driver versions in this demo are sample data used to showcase the interface. The vendor links are real official support pages.",
  },
  {
    q: "How do I install a printer driver on Windows?",
    a: "Download the package from the manufacturer, run the installer, and choose your connection type (USB or network). Windows may also detect the printer automatically once it is on the same network.",
  },
  {
    q: "How do I install a printer driver on macOS?",
    a: "Most modern printers work over AirPrint with no driver at all. Open System Settings → Printers & Scanners → Add Printer. If the model needs a vendor driver, install the package first, then add the printer.",
  },
  {
    q: "What if my printer model is not listed?",
    a: "Try searching a shorter fragment of the model name, or open your brand page and filter there. If it is still missing, the manufacturer's own support site is the authoritative source.",
  },
  {
    q: "Do I need a driver update if printing works fine?",
    a: "Usually not. Update when you hit a bug, upgrade your operating system, or need a feature such as duplex or scanning that your current driver does not expose.",
  },
  {
    q: "Why does my printer show as offline?",
    a: "Most often the printer dropped off Wi-Fi or its IP address changed. Power-cycle the printer, confirm it is on the same network as your computer, then re-add it.",
  },
  {
    q: "Will DriverDeck ever ask me to call a support number?",
    a: "No. There are no pop-ups pushing phone numbers, no fake scan results and no stalled progress bars. Tech-support scams use exactly those patterns; we deliberately avoid them.",
  },
];

function FaqPage() {
  useHead(pageMeta);

  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <h1 className="font-display text-3xl font-bold sm:text-4xl">
        Frequently asked questions
      </h1>
      <p className="mt-3 text-sm text-muted-foreground">
        Everything about finding, installing and troubleshooting printer
        drivers.
      </p>

      <Accordion
        type="single"
        collapsible
        className="glass-panel mt-10 rounded-2xl px-6"
      >
        {faqs.map((f) => (
          <AccordionItem key={f.q} value={f.q}>
            <AccordionTrigger className="text-left font-display text-base">
              {f.q}
            </AccordionTrigger>
            <AccordionContent className="text-sm text-muted-foreground">
              {f.a}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>

      <p className="mt-10 text-sm text-muted-foreground">
        Still stuck? Head to the{" "}
        <Link to="/support" className="text-primary hover:underline">
          technical support page
        </Link>
        .
      </p>
    </div>
  );
}

export default FaqPage;
