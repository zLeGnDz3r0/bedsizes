import Link from "next/link";
import { Footprint } from "@/components/charts";
import { Faq, JsonLd, SourcesNote, faqJsonLd, pageMetadata } from "@/components/ui";
import { SOURCES, formatPairCm, formatPairIn } from "@/lib/sizes";

export const metadata = pageMetadata({
  title: "Short queen mattress size: 60 × 75 inches (152.4 × 190.5 cm)",
  description:
    "A short queen mattress is 60 inches wide by 75 inches long (152.4 × 190.5 cm): queen width, 5 in shorter. Lippert lists this as an RV size. Not 60×80.",
  path: "/short-queen-mattress-size",
});

const faqs = [
  {
    q: "What is a short queen mattress size in inches?",
    a: "60 × 75 in (152.4 × 190.5 cm) per Lippert’s Short Queen listing.",
  },
  {
    q: "Will queen sheets fit a short queen?",
    a: "Width matches (60 in). Length does not: queen sheets are cut for 80 in, short queen is 75 in. Expect extra fabric in length.",
  },
  {
    q: "Is short queen a household Better Sleep Council size?",
    a: "No. The BSC chart is twin through California king. Short queen is an RV/specialty footprint.",
  },
];

export default function ShortQueenPage() {
  return (
    <main id="content">
      <div className="wrap">
        <JsonLd data={faqJsonLd(faqs)} />
        <p className="kicker">RV / specialty</p>
        <div className="answer-block">
          <span className="answer-num">60 × 75</span>
          <span className="answer-unit">inches — short queen</span>
          <p className="answer-eq">{formatPairCm(60, 75)}</p>
        </div>
        <h1>Short queen mattress size</h1>
        <p className="lede">
          A short queen is <strong>60 inches wide by 75 inches long</strong> (
          {formatPairCm(60, 75)}). Same width as a US queen, 5 inches shorter.
          Lippert sells this footprint as Short Queen; it is not on the Better
          Sleep Council household chart.
        </p>
        <dl className="eq-grid cols-4">
          <div className="eq">
            <dt>Width</dt>
            <dd>60 in</dd>
          </div>
          <div className="eq">
            <dt>Length</dt>
            <dd>75 in</dd>
          </div>
          <div className="eq">
            <dt>vs queen</dt>
            <dd>−5 in length</dd>
          </div>
          <div className="eq">
            <dt>Area</dt>
            <dd>4,500 in²</dd>
          </div>
        </dl>
        <Footprint widthIn={60} lengthIn={75} label="Short queen" />
        <p>
          US queen remains {formatPairIn(60, 80)}. Other RV footprints:{" "}
          <Link href="/rv-mattress-sizes">RV mattress sizes</Link>. Sheet notes:{" "}
          <Link href="/sheet-fit">sheet fit</Link>.
        </p>
        <h2>FAQ</h2>
        <Faq items={faqs} />
        <SourcesNote items={[SOURCES.lippertShortQueen, SOURCES.lippertBlog, SOURCES.bsc]} />
      </div>
    </main>
  );
}
