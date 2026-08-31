import Link from "next/link";
import { SheetFitTool } from "@/components/SheetFitTool";
import { Faq, JsonLd, SourcesNote, faqJsonLd, pageMetadata } from "@/components/ui";
import { SOURCES, cmToIn } from "@/lib/sizes";

export const metadata = pageMetadata({
  title: "Sheet fit and pocket depth: queen sheets are for 60×80",
  description:
    "US queen sheets fit 60×80 in. They do not fit 160×200 cm (~63.0×78.7 in). Pocket depth is a separate spec (IKEA DVALA 10 in / 26 cm; Brooklinen Luxe 16 in).",
  path: "/sheet-fit",
});

const faqs = [
  {
    q: "What size sheets fit a 60×80 mattress?",
    a: "US queen sheets. The fitted sheet is cut for 60 in by 80 in, then a pocket for thickness.",
  },
  {
    q: "Do US queen sheets fit 160×200 cm?",
    a: "No. 160 cm is 63.0 in — about 3 in wider than 60 in. 200 cm is 78.7 in — about 1.3 in shorter than 80 in.",
  },
  {
    q: "What is pocket depth?",
    a: "The fitted-sheet sidewall, not the mattress W×L. IKEA DVALA lists max mattress thickness 10 in / 26 cm. Brooklinen Luxe Core lists a 16 in pocket. Measure mattress plus topper.",
  },
];

export default function SheetFitPage() {
  const eu160w = cmToIn(160, 1);
  const eu160l = cmToIn(200, 1);
  const ukKingW = cmToIn(150, 1);
  const ukKingL = cmToIn(200, 1);

  return (
    <main id="content">
      <div className="wrap">
        <JsonLd data={faqJsonLd(faqs)} />
        <p className="kicker">Fitted sheets</p>
        <div className="answer-block">
          <span className="answer-num">60 × 80</span>
          <span className="answer-unit">inches — US queen sheet footprint</span>
          <p className="answer-eq">Not 160 × 200 cm · pocket depth is separate</p>
        </div>
        <h1>Sheet fit and pocket depth</h1>
        <p className="lede">
          Fitted sheets are a footprint plus a pocket. US queen sheets are cut
          for a <strong>60×80 in</strong> mattress. A 160×200 cm mattress is a
          different footprint. Pocket depth only answers “how thick,” not “how
          wide.”
        </p>

        <h2>Does this sheet fit?</h2>
        <SheetFitTool />

        <h2>Queen sheets on 60×80</h2>
        <p>
          Match. That is the{" "}
          <Link href="/queen-mattress-dimensions">US queen</Link> size on the
          Better Sleep Council chart and on Tempur-Pedic’s queen listing.
        </p>

        <h2>US queen sheets on 160×200 cm</h2>
        <div className="table-wrap">
          <table>
            <caption>Footprint mismatch</caption>
            <thead>
              <tr>
                <th>Item</th>
                <th>Width</th>
                <th>Length</th>
              </tr>
            </thead>
            <tbody>
              <tr className="is-hit">
                <td>US queen mattress / sheets</td>
                <td>60 in / 152.4 cm</td>
                <td>80 in / 203.2 cm</td>
              </tr>
              <tr>
                <td>160×200 cm mattress (IKEA/EU)</td>
                <td>
                  160 cm / {eu160w} in
                </td>
                <td>
                  200 cm / {eu160l} in
                </td>
              </tr>
              <tr>
                <td>Difference (mattress − sheets)</td>
                <td>+{ (eu160w - 60).toFixed(1) } in</td>
                <td>{ (eu160l - 80).toFixed(1) } in</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          The mattress is wider than the sheet. US queen fitted sheets typically
          will not go on. Buy 160×200 cm sheets (IKEA DVALA lists that size) or
          measure the actual mattress.
        </p>

        <h2>UK king 150×200 cm</h2>
        <p>
          UK king is {ukKingW} × {ukKingL} in. US queen is 2.4 cm wider and 3.2
          cm longer. Close on a tape, not a labeled match. NBF allows ±20 mm on
          UK advertised sizes.
        </p>

        <h2>Other US mismatches</h2>
        <div className="table-wrap">
          <table>
            <caption>Same name does not mean same sheet</caption>
            <thead>
              <tr>
                <th>Mattress</th>
                <th>Inches</th>
                <th>Use these sheets</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <Link href="/twin-bed-dimensions">Twin</Link>
                </td>
                <td>38 × 75</td>
                <td>Twin — not twin XL</td>
              </tr>
              <tr>
                <td>
                  <Link href="/twin-xl-mattress-dimensions">Twin XL</Link>
                </td>
                <td>38 × 80</td>
                <td>Twin XL — 5 in longer than twin</td>
              </tr>
              <tr>
                <td>
                  <Link href="/full-mattress-dimensions">Full</Link>
                </td>
                <td>53 × 75</td>
                <td>Full / double</td>
              </tr>
              <tr>
                <td>
                  <Link href="/short-queen-mattress-size">Short queen</Link>
                </td>
                <td>60 × 75</td>
                <td>Short-queen or RV sheets; queen is 5 in long</td>
              </tr>
              <tr>
                <td>
                  <Link href="/king-mattress-dimensions">King</Link>
                </td>
                <td>76 × 80</td>
                <td>King — not California king</td>
              </tr>
              <tr>
                <td>
                  <Link href="/california-king-mattress-dimensions">California king</Link>
                </td>
                <td>72 × 84</td>
                <td>California king</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2>Pocket depth</h2>
        <p>
          Thickness is not a named mattress size. Fitted-sheet makers publish a
          maximum mattress height:
        </p>
        <ul className="gotchas">
          <li>
            <strong>IKEA DVALA:</strong> fits mattresses up to 10 in / 26 cm
            thick.
          </li>
          <li>
            <strong>Brooklinen Luxe Core:</strong> fitted sheet pocket depth 16
            in (manufacturer listing).
          </li>
          <li>
            Add any mattress topper to the height before comparing to pocket
            depth. A 60×80 queen with a 4 in topper still needs queen-width
            sheets, just a deeper pocket.
          </li>
        </ul>
        <h2>FAQ</h2>
        <Faq items={faqs} />
        <SourcesNote
          items={[
            SOURCES.bsc,
            SOURCES.ikeaEu,
            SOURCES.ikeaDvala,
            SOURCES.ikeaDvalaSizes,
            SOURCES.brooklinen,
            SOURCES.nbfTol,
          ]}
        />
      </div>
    </main>
  );
}
