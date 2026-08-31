import Link from "next/link";
import { SizePage } from "@/components/SizePage";
import { pageMetadata } from "@/components/ui";
import { SOURCES, US_SIZES } from "@/lib/sizes";

const size = US_SIZES.find((s) => s.id === "king")!;

export const metadata = pageMetadata({
  title: "King mattress dimensions: 76 × 80 inches (193.0 × 203.2 cm)",
  description:
    "A US king mattress is 76 inches wide by 80 inches long (193.0 × 203.2 cm). A UK king is 150×200 cm — not the same. California king is 72×84.",
  path: "/king-mattress-dimensions",
});

export default function KingPage() {
  return (
    <SizePage
      size={size}
      kicker="US king"
      h1="King mattress dimensions"
      extraSources={[SOURCES.tempur, SOURCES.nbfSizes]}
      extraFaq={[
        {
          q: "Is a US king the same as a UK king?",
          a: "No. US king = 76×80 in (193.0 × 203.2 cm). UK king = 150×200 cm (about 59.1 × 78.7 in). The US king is much wider.",
        },
        {
          q: "Do king sheets fit a California king?",
          a: "No. King is 76×80; California king is 72×84. Width and length both differ.",
        },
      ]}
    >
      <p>
        Split king is two{" "}
        <Link href="/twin-xl-mattress-dimensions">twin XL (38×80)</Link>{" "}
        mattresses. Side-by-side with California king:{" "}
        <Link href="/king-vs-california-king">76×80 vs 72×84</Link>.
      </p>
    </SizePage>
  );
}
