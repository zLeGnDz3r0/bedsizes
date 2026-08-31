import Link from "next/link";
import { SizePage } from "@/components/SizePage";
import { pageMetadata } from "@/components/ui";
import { SOURCES, US_SIZES } from "@/lib/sizes";

const size = US_SIZES.find((s) => s.id === "cal-king")!;

export const metadata = pageMetadata({
  title: "California king mattress dimensions: 72 × 84 inches (182.9 × 213.4 cm)",
  description:
    "A California king mattress is 72 inches wide by 84 inches long (182.9 × 213.4 cm). A US king is 76×80 — 4 in wider and 4 in shorter. King sheets do not fit.",
  path: "/california-king-mattress-dimensions",
});

export default function CalKingPage() {
  return (
    <SizePage
      size={size}
      kicker="US California king"
      h1="California king mattress dimensions"
      extraSources={[SOURCES.tempur]}
      extraFaq={[
        {
          q: "Which is bigger, king or California king?",
          a: "Surface area is almost the same: king 6,080 in² vs California king 6,048 in². King is wider; California king is longer.",
        },
        {
          q: "Is a California king the same as an RV narrow king?",
          a: "Both are 72 in wide. California king is 84 in long; Lippert’s narrow king is 72×80 in (4 in shorter).",
        },
      ]}
    >
      <p>
        Full comparison: <Link href="/king-vs-california-king">king vs California king</Link>.
        RV 72×80 is listed under <Link href="/rv-mattress-sizes">RV mattress sizes</Link>.
      </p>
    </SizePage>
  );
}
