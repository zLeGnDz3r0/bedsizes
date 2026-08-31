import Link from "next/link";
import { Faq, JsonLd, SourcesNote, faqJsonLd, pageMetadata } from "@/components/ui";
import { RV_BUNK_IN, RV_SIZES, SOURCES, inToCm } from "@/lib/sizes";

export const metadata = pageMetadata({
  title: "RV mattress sizes: short queen 60×75, narrow king 72×80, and bunks",
  description:
    "RV mattress sizes from Lippert: Short Queen 60×75, Queen 60×80, Narrow King 72×80, King 76×80 in, plus common bunk footprints. Measure the platform — labels vary.",
  path: "/rv-mattress-sizes",
});

const faqs = [
  {
    q: "What is an RV short queen size?",
    a: "60 × 75 in (152.4 × 190.5 cm) per Lippert.",
  },
  {
    q: "What is an RV king vs narrow king?",
    a: "Lippert: king 76×80 in, narrow king 72×80 in. Narrow king matches California king width but not the 84 in length.",
  },
  {
    q: "Is there one official RV mattress standard?",
    a: "No. RVIA standards cover vehicle construction, not mattress footprints. Use manufacturer listings and measure the platform.",
  },
];

export default function RvPage() {
  return (
    <main id="content">
      <div className="wrap">
        <JsonLd data={faqJsonLd(faqs)} />
        <p className="kicker">RV footprints</p>
        <div className="answer-block">
          <span className="answer-num">60 × 75</span>
          <span className="answer-unit">inches — short queen (common RV)</span>
          <p className="answer-eq">Also 60×80, 72×80, 76×80 · bunks vary</p>
        </div>
        <h1>RV mattress sizes</h1>
        <p className="lede">
          RV mattress labels reuse household names but the footprint may be
          shorter or narrower. Figures below are Lippert’s published sizes, not
          an RVIA mattress standard. Measure length, width, and any radius
          corners on the platform.
        </p>
        <div className="table-wrap">
          <table>
            <caption>Lippert named RV sizes</caption>
            <thead>
              <tr>
                <th>Name</th>
                <th>Inches</th>
                <th>Centimetres</th>
                <th>Notes</th>
              </tr>
            </thead>
            <tbody>
              {RV_SIZES.map((size) => (
                <tr key={size.id}>
                  <td>
                    {size.href ? <Link href={size.href}>{size.name}</Link> : size.name}
                  </td>
                  <td>
                    {size.widthIn} × {size.lengthIn}
                  </td>
                  <td>
                    {inToCm(size.widthIn)} × {inToCm(size.lengthIn)}
                  </td>
                  <td className="wrap-cell">{size.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <h2>Bunk sizes Lippert lists as common</h2>
        <p>
          These are example measurements from Lippert’s RV size guide, not a
          single bunk standard.
        </p>
        <div className="table-wrap">
          <table>
            <caption>Common RV bunk measurements (Lippert)</caption>
            <thead>
              <tr>
                <th>Inches</th>
                <th>Centimetres</th>
              </tr>
            </thead>
            <tbody>
              {RV_BUNK_IN.map((b) => (
                <tr key={`${b.widthIn}x${b.lengthIn}`}>
                  <td>
                    {b.widthIn} × {b.lengthIn}
                  </td>
                  <td>
                    {inToCm(b.widthIn)} × {inToCm(b.lengthIn)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <ul className="gotchas">
          <li>
            <strong>Short queen vs queen.</strong>{" "}
            <Link href="/short-queen-mattress-size">60×75</Link> vs{" "}
            <Link href="/queen-mattress-dimensions">60×80</Link>. Household queen
            sheets are 5 in long for a short queen.
          </li>
          <li>
            <strong>Narrow king vs California king.</strong> Both 72 in wide;
            Cal king is 84 in long. See{" "}
            <Link href="/california-king-mattress-dimensions">California king</Link>.
          </li>
          <li>
            <strong>Radius corners and thickness.</strong> Many RV platforms are
            not a sharp rectangle. Thickness is limited by slide-outs and
            overhead cabinets — measure height separately from the W×L label.
          </li>
        </ul>
        <h2>FAQ</h2>
        <Faq items={faqs} />
        <SourcesNote items={[SOURCES.lippertBlog, SOURCES.lippertShortQueen]} />
      </div>
    </main>
  );
}
