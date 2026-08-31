import Link from "next/link";
import { Footprint } from "@/components/charts";
import { Faq, JsonLd, SourcesNote, faqJsonLd, pageMetadata } from "@/components/ui";
import { SOURCES, inToCm } from "@/lib/sizes";

export const metadata = pageMetadata({
  title: "King vs California king: 76×80 vs 72×84 inches",
  description:
    "US king is 76×80 in (193.0×203.2 cm). California king is 72×84 in (182.9×213.4 cm). King is 4 in wider; Cal king is 4 in longer. Sheets do not interchange.",
  path: "/king-vs-california-king",
});

const faqs = [
  {
    q: "Which is bigger, king or California king?",
    a: "King area is 6,080 in²; California king is 6,048 in². King is wider (76 vs 72 in). California king is longer (84 vs 80 in).",
  },
  {
    q: "Can I put king sheets on a California king?",
    a: "No. Both width and length differ by 4 in.",
  },
];

export default function KingVsCalPage() {
  return (
    <main id="content">
      <div className="wrap">
        <JsonLd data={faqJsonLd(faqs)} />
        <p className="kicker">US comparison</p>
        <div className="answer-block">
          <span className="answer-num">76×80 vs 72×84</span>
          <span className="answer-unit">inches — king vs California king</span>
          <p className="answer-eq">Same-ish area, different rectangle</p>
        </div>
        <h1>King vs California king</h1>
        <p className="lede">
          A US king is <strong>76 × 80 in</strong> ({inToCm(76)} × {inToCm(80)}{" "}
          cm). A California king is <strong>72 × 84 in</strong> ({inToCm(72)} ×{" "}
          {inToCm(84)} cm). The California king is 4 inches narrower and 4
          inches longer. King sheets do not fit a California king.
        </p>
        <div className="compare-grid">
          <div className="compare-card">
            <h3>
              <Link href="/king-mattress-dimensions">King</Link>
            </h3>
            <Footprint widthIn={76} lengthIn={80} label="King" />
            <dl className="compare-dl">
              <dt>Inches</dt>
              <dd>76 × 80</dd>
              <dt>Centimetres</dt>
              <dd>
                {inToCm(76)} × {inToCm(80)}
              </dd>
              <dt>Area</dt>
              <dd>6,080 in²</dd>
              <dt>Split</dt>
              <dd>Two twin XL (38×80)</dd>
            </dl>
          </div>
          <div className="compare-card">
            <h3>
              <Link href="/california-king-mattress-dimensions">California king</Link>
            </h3>
            <Footprint widthIn={72} lengthIn={84} label="Cal king" />
            <dl className="compare-dl">
              <dt>Inches</dt>
              <dd>72 × 84</dd>
              <dt>Centimetres</dt>
              <dd>
                {inToCm(72)} × {inToCm(84)}
              </dd>
              <dt>Area</dt>
              <dd>6,048 in²</dd>
              <dt>RV cousin</dt>
              <dd>Narrow king is 72×80, not 72×84</dd>
            </dl>
          </div>
        </div>
        <ul className="gotchas">
          <li>
            <strong>UK king is neither of these.</strong> UK king is 150×200 cm.
            See <Link href="/us-vs-uk-eu-mattress-sizes">US vs UK/EU</Link>.
          </li>
          <li>
            <strong>Sheets.</strong> Buy the label that matches the footprint.{" "}
            <Link href="/sheet-fit">Sheet fit</Link>.
          </li>
        </ul>
        <h2>FAQ</h2>
        <Faq items={faqs} />
        <SourcesNote items={[SOURCES.bsc, SOURCES.tempur, SOURCES.lippertBlog]} />
      </div>
    </main>
  );
}
