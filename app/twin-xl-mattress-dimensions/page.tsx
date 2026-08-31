import Link from "next/link";
import { SizePage } from "@/components/SizePage";
import { pageMetadata } from "@/components/ui";
import { SOURCES, US_SIZES } from "@/lib/sizes";

const size = US_SIZES.find((s) => s.id === "twin-xl")!;

export const metadata = pageMetadata({
  title: "Twin XL mattress dimensions: 38 × 80 inches (96.5 × 203.2 cm)",
  description:
    "A US twin XL mattress is 38 inches wide by 80 inches long (96.5 × 203.2 cm). Same length as queen and king; 5 in longer than twin. Sourced.",
  path: "/twin-xl-mattress-dimensions",
});

export default function TwinXlPage() {
  return (
    <SizePage
      size={size}
      kicker="US twin XL"
      h1="Twin XL mattress dimensions"
      extraSources={[SOURCES.tempur]}
      extraFaq={[
        {
          q: "Do two twin XL mattresses make a king?",
          a: "Yes. 38+38 = 76 in wide by 80 in long, which is the US king footprint. That pairing is a split king. Tempur-Pedic lists Split King as 76×80 (two Twin XLs).",
        },
        {
          q: "Will twin sheets fit twin XL?",
          a: "Width matches (38 in). Length does not: twin is 75 in, twin XL is 80 in. Use twin XL sheets.",
        },
      ]}
    >
      <p>
        College-dorm length is the 80 in figure, not the 75 in twin. Compare{" "}
        <Link href="/twin-bed-dimensions">twin 38×75</Link> and{" "}
        <Link href="/king-mattress-dimensions">king 76×80</Link>.
      </p>
    </SizePage>
  );
}
