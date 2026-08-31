import Link from "next/link";
import { SizePage } from "@/components/SizePage";
import { pageMetadata } from "@/components/ui";
import { SOURCES, US_SIZES } from "@/lib/sizes";

const size = US_SIZES.find((s) => s.id === "full")!;

export const metadata = pageMetadata({
  title: "Full mattress dimensions: 53 × 75 inches (134.6 × 190.5 cm)",
  description:
    "A US full (double) mattress is 53 inches wide by 75 inches long on the Better Sleep Council chart (134.6 × 190.5 cm). Tempur-Pedic lists 53×74. Not 60×80.",
  path: "/full-mattress-dimensions",
});

export default function FullPage() {
  return (
    <SizePage
      size={size}
      kicker="US full / double"
      h1="Full mattress dimensions"
      extraSources={[SOURCES.tempur]}
      extraFaq={[
        {
          q: "Is a full the same as a double?",
          a: "In US retail, full and double are the same named size. The Better Sleep Council lists it as 53×75 in.",
        },
        {
          q: "Is full 54×75?",
          a: "Many retail charts print 54×75. The sourced figures used here are 53×75 (Better Sleep Council) and 53×74 (Tempur-Pedic TEMPUR-Cloud). Measure the actual mattress; do not assume 54.",
        },
        {
          q: "Is a US full the same as a UK double?",
          a: "No. A UK double is 135×190 cm (about 53.1 × 74.8 in) — close in width, defined in centimetres, and a different sheet system.",
        },
      ]}
    >
      <p>
        Two adults on a full get about 26.5 in of width each, less than a crib
        interior (28 in). Queen is the 60×80 step up:{" "}
        <Link href="/queen-mattress-dimensions">queen dimensions</Link>.
      </p>
    </SizePage>
  );
}
