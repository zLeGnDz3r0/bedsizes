import Link from "next/link";
import { SizePage } from "@/components/SizePage";
import { pageMetadata } from "@/components/ui";
import { SOURCES, US_SIZES } from "@/lib/sizes";

const size = US_SIZES.find((s) => s.id === "twin")!;

export const metadata = pageMetadata({
  title: "Twin bed dimensions: 38 × 75 inches (96.5 × 190.5 cm)",
  description:
    "A US twin (single) mattress is 38 inches wide by 75 inches long (96.5 × 190.5 cm). Twin XL is 38×80. Sourced from the Better Sleep Council.",
  path: "/twin-bed-dimensions",
});

export default function TwinPage() {
  return (
    <SizePage
      size={size}
      kicker="US twin / single"
      h1="Twin bed dimensions"
      extraSources={[SOURCES.tempur]}
      extraFaq={[
        {
          q: "Is twin the same as twin XL?",
          a: "No. Both are 38 in wide. Twin is 75 in long; twin XL is 80 in long (queen/king length).",
        },
        {
          q: "Is a US twin the same as a UK single?",
          a: "No. A UK single is 90×190 cm (about 35.4 × 74.8 in). US twin is 38×75 in (96.5 × 190.5 cm) — wider.",
        },
      ]}
    >
      <p>
        Twin XL adds 5 in of length at the same 38 in width — see{" "}
        <Link href="/twin-xl-mattress-dimensions">twin XL dimensions</Link>. Two
        twin XL mattresses are the usual split-king pair (76×80).
      </p>
    </SizePage>
  );
}
