import Link from "next/link";
import { SizeTable, WidthScale } from "@/components/charts";
import { Faq, JsonLd, LookupDir, SourcesNote, faqJsonLd, pageMetadata } from "@/components/ui";
import { SHORT_QUEEN, SOURCES, US_SIZES } from "@/lib/sizes";

export const metadata = pageMetadata({
  title: "US mattress size chart: inches and cm",
  description:
    "US mattress sizes in inches and centimetres: Twin 38×75, Twin XL 38×80, Full 53×75, Queen 60×80, King 76×80, California King 72×84. Sourced from the Better Sleep Council (ISPA).",
  path: "/",
});

const faqs = [
  {
    q: "What size is a queen mattress in inches?",
    a: "60 inches wide by 80 inches long (152.4 × 203.2 cm).",
  },
  {
    q: "Is a UK king the same as a US king?",
    a: "No. A UK king is 150 × 200 cm (about 59.1 × 78.7 in). A US king is 76 × 80 in (193.0 × 203.2 cm).",
  },
  {
    q: "What size sheets fit a 60×80 mattress?",
    a: "US queen sheets are cut for 60×80 in. They are not sized for a 160×200 cm European mattress.",
  },
];

export default function HomePage() {
  return (
    <main id="content">
      <div className="wrap">
        <JsonLd data={faqJsonLd(faqs)} />
        <p className="kicker">US mattress sizes</p>
        <div className="answer-block">
          <span className="answer-num">60 × 80</span>
          <span className="answer-unit">inches — US queen (most-searched size)</span>
          <p className="answer-eq">152.4 × 203.2 cm · 1 in = 2.54 cm</p>
        </div>
        <h1>Mattress size chart (inches and cm)</h1>
        <p className="lede">
          Named US sizes below are the Better Sleep Council figures (ISPA-sponsored).
          Width and length are the lookup; thickness is not a size name. This site
          does not sell mattresses.
        </p>
        <SizeTable sizes={US_SIZES} caption="Standard US named sizes" />
        <h2>Relative width</h2>
        <WidthScale highlight="queen" />
        <h2>Also on this site</h2>
        <div className="table-wrap">
          <table>
            <caption>Specialty US footprints</caption>
            <thead>
              <tr>
                <th>Size</th>
                <th>Inches</th>
                <th>Centimetres</th>
                <th>Notes</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <Link href="/short-queen-mattress-size">Short queen</Link>
                </td>
                <td>
                  {SHORT_QUEEN.widthIn} × {SHORT_QUEEN.lengthIn}
                </td>
                <td>152.4 × 190.5</td>
                <td className="wrap-cell">Lippert RV spec; 5 in shorter than queen</td>
              </tr>
              <tr>
                <td>
                  <Link href="/crib-mattress-size">Full-size crib (minimum)</Link>
                </td>
                <td>27¼ × 51⅝</td>
                <td>69.0 × 131.0</td>
                <td className="wrap-cell">16 CFR 1241 / ASTM F2933 minimum</td>
              </tr>
            </tbody>
          </table>
        </div>
        <ul className="gotchas">
          <li>
            <strong>Queen is 60×80 in.</strong> That is not a UK king (150×200 cm)
            and not a 160×200 cm EU/IKEA mattress. See{" "}
            <Link href="/us-vs-uk-eu-mattress-sizes">US vs UK/EU</Link>.
          </li>
          <li>
            <strong>Full/double is 53×75 in</strong> on the Better Sleep Council
            chart. Tempur-Pedic lists Full 53×74. Retail round-ups of 54×75 are
            not used as the sourced figure here.
          </li>
          <li>
            <strong>King ≠ California king.</strong> 76×80 vs 72×84. Sheets do not
            interchange. See <Link href="/king-vs-california-king">the comparison</Link>.
          </li>
          <li>
            <strong>Sheets follow the footprint, then pocket depth.</strong> Queen
            sheets fit 60×80. US queen sheets on 160×200 cm are too narrow. See{" "}
            <Link href="/sheet-fit">sheet fit</Link>.
          </li>
        </ul>
        <h2>Lookup pages</h2>
        <LookupDir />
        <h2>FAQ</h2>
        <Faq items={faqs} />
        <SourcesNote
          items={[SOURCES.bsc, SOURCES.tempur, SOURCES.lippertShortQueen, SOURCES.cfr1241]}
        />
      </div>
    </main>
  );
}
