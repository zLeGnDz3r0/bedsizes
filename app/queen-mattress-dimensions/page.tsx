import Link from "next/link";
import { SizePage } from "@/components/SizePage";
import { pageMetadata } from "@/components/ui";
import { SOURCES, US_SIZES } from "@/lib/sizes";

const size = US_SIZES.find((s) => s.id === "queen")!;

export const metadata = pageMetadata({
  title: "Queen mattress dimensions: 60 × 80 inches (152.4 × 203.2 cm)",
  description:
    "A US queen mattress is 60 inches wide by 80 inches long (152.4 × 203.2 cm). Not a UK king (150×200 cm) and not 160×200 cm. Sourced. No shop.",
  path: "/queen-mattress-dimensions",
});

export default function QueenPage() {
  return (
    <SizePage
      size={size}
      kicker="US queen"
      h1="Queen mattress dimensions"
      extraSources={[SOURCES.tempur, SOURCES.nbfSizes, SOURCES.ikeaEu]}
      extraFaq={[
        {
          q: "Will queen sheets fit a 60×80 mattress?",
          a: "Yes. US queen sheets are cut for 60×80 in. Check pocket depth against mattress thickness separately.",
        },
        {
          q: "Do US queen sheets fit 160×200 cm?",
          a: "No. 160×200 cm is about 63.0 × 78.7 in. That mattress is ~3 in wider and ~1.3 in shorter than 60×80. US queen fitted sheets are typically too narrow.",
        },
        {
          q: "Is a US queen the same as a UK king?",
          a: "No. A UK king is 150×200 cm (about 59.1 × 78.7 in). Close in width, shorter, and a different sheet system.",
        },
      ]}
    >
      <h2>60 × 80 compared with nearby sizes</h2>
      <ul className="gotchas">
        <li>
          <strong>vs full/double (53×75).</strong> Queen is 7 in wider and 5 in
          longer.
        </li>
        <li>
          <strong>vs king (76×80).</strong> Same length; king is 16 in wider.
        </li>
        <li>
          <strong>vs short queen (60×75).</strong> Same width; short queen is 5 in
          shorter (common RV size).
        </li>
        <li>
          <strong>vs UK king (150×200 cm).</strong> Names collide; footprints do not.
        </li>
      </ul>
      <p>
        Sheet math: <Link href="/sheet-fit">queen sheets on 60×80</Link>, and why
        US queen sheets fail on 160×200. International names:{" "}
        <Link href="/us-vs-uk-eu-mattress-sizes">US vs UK/EU</Link>.
      </p>
    </SizePage>
  );
}
