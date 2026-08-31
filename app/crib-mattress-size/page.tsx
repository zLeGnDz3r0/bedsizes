import Link from "next/link";
import { Faq, JsonLd, SourcesNote, faqJsonLd, pageMetadata } from "@/components/ui";
import { CRIB, SOURCES, formatInch, inToCm } from "@/lib/sizes";

export const metadata = pageMetadata({
  title: "Crib mattress size: at least 27¼ × 51⅝ inches (690 × 1310 mm)",
  description:
    "A US full-size crib mattress must be at least 27¼ × 51⅝ in (690 × 1310 mm) under 16 CFR 1241 / ASTM F2933. Full-size crib interior is 28 ± ⅝ × 52⅜ ± ⅝ in.",
  path: "/crib-mattress-size",
});

const faqs = [
  {
    q: "What is the legal minimum crib mattress size in the US?",
    a: "At least 27¼ in (690 mm) wide and 51⅝ in (1310 mm) long. That is a minimum, not a target to undershoot.",
  },
  {
    q: "What is the interior of a full-size crib?",
    a: "28 ± ⅝ in wide by 52⅜ ± ⅝ in long (CPSC full-size crib guidance / ASTM F1169).",
  },
  {
    q: "Is 27 × 52 a legal size?",
    a: "27 × 52 in is a rounded consumer label. The regulation is 27¼ × 51⅝ in minimum. A mattress shorter or narrower than the minimum is non-compliant.",
  },
];

export default function CribPage() {
  return (
    <main id="content">
      <div className="wrap">
        <JsonLd data={faqJsonLd(faqs)} />
        <p className="kicker">US full-size crib</p>
        <div className="answer-block">
          <span className="answer-num">
            {formatInch(CRIB.minWidthIn)} × {formatInch(CRIB.minLengthIn)}
          </span>
          <span className="answer-unit">inches — minimum mattress size</span>
          <p className="answer-eq">
            {CRIB.minWidthMm} × {CRIB.minLengthMm} mm · 16 CFR 1241
          </p>
        </div>
        <h1>Crib mattress size</h1>
        <p className="lede">
          A full-size crib mattress in the United States must measure{" "}
          <strong>at least 27¼ inches wide and 51⅝ inches long</strong> (690 ×
          1310 mm). That is the CPSC mandatory standard (16 CFR Part 1241,
          incorporating ASTM F2933), not a retail nickname.
        </p>
        <dl className="eq-grid">
          <div className="eq">
            <dt>Mattress min. width</dt>
            <dd>27¼ in / 690 mm</dd>
          </div>
          <div className="eq">
            <dt>Mattress min. length</dt>
            <dd>51⅝ in / 1310 mm</dd>
          </div>
          <div className="eq">
            <dt>Crib interior width</dt>
            <dd>28 ± ⅝ in</dd>
          </div>
          <div className="eq">
            <dt>Crib interior length</dt>
            <dd>52⅜ ± ⅝ in</dd>
          </div>
        </dl>
        <p className="warn">
          With a test sheet on the mattress, the corner gap must not exceed 3.15
          in (80.0 mm). Gaps are an entrapment hazard. Thickness and firmness
          are separate safety requirements — this page is the footprint only.
        </p>
        <h2>Converted centimetres</h2>
        <div className="table-wrap">
          <table>
            <caption>Crib figures as published, plus inch-to-cm conversion</caption>
            <thead>
              <tr>
                <th>Measure</th>
                <th>Source units</th>
                <th>Other units</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="wrap-cell">Mattress minimum</td>
                <td>27¼ × 51⅝ in · 690 × 1310 mm</td>
                <td>
                  {inToCm(CRIB.minWidthIn)} × {inToCm(CRIB.minLengthIn)} cm
                  (from inches)
                </td>
              </tr>
              <tr>
                <td className="wrap-cell">Crib interior (nominal)</td>
                <td>28 × 52⅜ in</td>
                <td>
                  {inToCm(28)} × {inToCm(52.375)} cm
                </td>
              </tr>
              <tr>
                <td className="wrap-cell">Max corner gap</td>
                <td>3.15 in / 80.0 mm</td>
                <td>{inToCm(3.15)} cm</td>
              </tr>
            </tbody>
          </table>
        </div>
        <ul className="gotchas">
          <li>
            <strong>Non-full-size cribs and play yards</strong> are not 27¼ ×
            51⅝. After-market mattresses must match the original product; do not
            force a full-size crib mattress into a smaller enclosure.
          </li>
          <li>
            Next size up in household bedding is{" "}
            <Link href="/twin-bed-dimensions">twin 38×75</Link>, which is not a
            crib replacement.
          </li>
        </ul>
        <h2>FAQ</h2>
        <Faq items={faqs} />
        <SourcesNote items={[SOURCES.cfr1241, SOURCES.cpscCrib]} />
      </div>
    </main>
  );
}
