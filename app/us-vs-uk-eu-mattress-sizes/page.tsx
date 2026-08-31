import Link from "next/link";
import { Faq, JsonLd, SourcesNote, faqJsonLd, pageMetadata } from "@/components/ui";
import {
  EU_SIZES,
  SOURCES,
  UK_SIZES,
  US_SIZES,
  cmToIn,
  formatCmAsIn,
  formatPairCm,
  inToCm,
} from "@/lib/sizes";

export const metadata = pageMetadata({
  title: "US vs UK vs EU mattress sizes: UK king is not a US king",
  description:
    "US queen is 60×80 in. UK king is 150×200 cm. EU/IKEA 160×200 cm is not a US queen. Name collisions and sourced footprints for US, UK, and EU mattresses.",
  path: "/us-vs-uk-eu-mattress-sizes",
});

const faqs = [
  {
    q: "Is a UK king the same as a US king?",
    a: "No. UK king = 150×200 cm (~59.1×78.7 in). US king = 76×80 in (193.0×203.2 cm).",
  },
  {
    q: "Is 160×200 cm a US queen?",
    a: "No. 160×200 cm is ~63.0×78.7 in. US queen is 60×80 in (152.4×203.2 cm).",
  },
  {
    q: "Will US queen sheets fit a UK king?",
    a: "Unlikely to be a clean fit. US queen is 152.4×203.2 cm vs UK king 150×200 cm. See sheet fit.",
  },
];

export default function ComparePage() {
  return (
    <main id="content">
      <div className="wrap">
        <JsonLd data={faqJsonLd(faqs)} />
        <p className="kicker">Name collisions</p>
        <div className="answer-block">
          <span className="answer-num">UK king ≠ US king</span>
          <span className="answer-unit">150×200 cm vs 76×80 in</span>
          <p className="answer-eq">US queen 60×80 in is also not 160×200 cm</p>
        </div>
        <h1>US vs UK vs EU mattress sizes</h1>
        <p className="lede">
          Size names do not travel. A “king” in the UK is a National Bed
          Federation 150×200 cm mattress. A “king” in the US is 76×80 in. A
          160×200 cm mattress (IKEA/continental) is sometimes nicknamed king or
          queen depending on the country — it is neither US size.
        </p>

        <div className="compare-grid">
          <div className="compare-card">
            <h3>US queen</h3>
            <dl className="compare-dl">
              <dt>Inches</dt>
              <dd>60 × 80</dd>
              <dt>Centimetres</dt>
              <dd>{formatPairCm(60, 80)}</dd>
              <dt>Source</dt>
              <dd>Better Sleep Council</dd>
            </dl>
          </div>
          <div className="compare-card">
            <h3>UK king</h3>
            <dl className="compare-dl">
              <dt>Centimetres</dt>
              <dd>150 × 200</dd>
              <dt>Inches</dt>
              <dd>{formatCmAsIn(150, 200)}</dd>
              <dt>Source</dt>
              <dd>National Bed Federation</dd>
            </dl>
          </div>
        </div>

        <div className="compare-grid">
          <div className="compare-card">
            <h3>US king</h3>
            <dl className="compare-dl">
              <dt>Inches</dt>
              <dd>76 × 80</dd>
              <dt>Centimetres</dt>
              <dd>{inToCm(76)} × {inToCm(80)}</dd>
              <dt>Source</dt>
              <dd>Better Sleep Council</dd>
            </dl>
          </div>
          <div className="compare-card">
            <h3>160 × 200 cm</h3>
            <dl className="compare-dl">
              <dt>Centimetres</dt>
              <dd>160 × 200</dd>
              <dt>Inches</dt>
              <dd>{formatCmAsIn(160, 200)}</dd>
              <dt>Source</dt>
              <dd>IKEA continental sizes</dd>
            </dl>
          </div>
        </div>

        <h2>US named sizes (inches first)</h2>
        <div className="table-wrap">
          <table>
            <caption>Better Sleep Council</caption>
            <thead>
              <tr>
                <th>US name</th>
                <th>Inches</th>
                <th>Centimetres</th>
              </tr>
            </thead>
            <tbody>
              {US_SIZES.map((s) => (
                <tr key={s.id}>
                  <td>
                    <Link href={s.href}>{s.name}</Link>
                  </td>
                  <td>
                    {s.widthIn} × {s.lengthIn}
                  </td>
                  <td>
                    {inToCm(s.widthIn)} × {inToCm(s.lengthIn)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h2>UK named sizes (centimetres first)</h2>
        <p className="note">
          NBF accepted industry practice is ±20 mm on stated length and width.
          Metric and imperial names on UK labels are not exact inch equivalents.
        </p>
        <div className="table-wrap">
          <table>
            <caption>National Bed Federation</caption>
            <thead>
              <tr>
                <th>UK name</th>
                <th>Centimetres</th>
                <th>Inches (converted)</th>
              </tr>
            </thead>
            <tbody>
              {UK_SIZES.map((s) => (
                <tr key={s.id} className={s.id === "uk-king" ? "is-hit" : undefined}>
                  <td>{s.name}</td>
                  <td>
                    {s.widthCm} × {s.lengthCm}
                  </td>
                  <td>
                    {cmToIn(s.widthCm, 1)} × {cmToIn(s.lengthCm, 1)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h2>EU / IKEA continental sizes</h2>
        <div className="table-wrap">
          <table>
            <caption>IKEA Switzerland: 80, 90, 140, 160, 180 × 200 cm</caption>
            <thead>
              <tr>
                <th>Footprint</th>
                <th>Centimetres</th>
                <th>Inches (converted)</th>
              </tr>
            </thead>
            <tbody>
              {EU_SIZES.map((s) => (
                <tr key={s.id} className={s.widthCm === 160 ? "is-hit" : undefined}>
                  <td>{s.name}</td>
                  <td>
                    {s.widthCm} × {s.lengthCm}
                  </td>
                  <td>
                    {cmToIn(s.widthCm, 1)} × {cmToIn(s.lengthCm, 1)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <ul className="gotchas">
          <li>
            <strong>US queen sheets on 160×200.</strong> Mattress is wider than
            60 in. See <Link href="/sheet-fit">sheet fit</Link>.
          </li>
          <li>
            <strong>UK single 90×190 vs US twin 38×75.</strong> Twin is wider
            (~96.5 cm vs 90 cm).
          </li>
          <li>
            <strong>UK super king 180×200 vs US king 76×80.</strong> Super king
            is ~70.9×78.7 in — narrower and shorter than a US king.
          </li>
        </ul>
        <h2>FAQ</h2>
        <Faq items={faqs} />
        <SourcesNote
          items={[SOURCES.bsc, SOURCES.nbfSizes, SOURCES.nbfTol, SOURCES.nbfCourse, SOURCES.ikeaEu]}
        />
      </div>
    </main>
  );
}
