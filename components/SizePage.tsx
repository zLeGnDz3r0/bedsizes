import type { ReactNode } from "react";
import Link from "next/link";
import { Footprint, SizeTable, WidthScale } from "@/components/charts";
import { Faq, JsonLd, SourcesNote, faqJsonLd } from "@/components/ui";
import type { MattressSize, SourceRef } from "@/lib/sizes";
import {
  formatPairCm,
  formatPairIn,
  US_SIZES,
} from "@/lib/sizes";

export function SizePage({
  size,
  kicker,
  h1,
  extraFaq,
  extraSources,
  children,
}: {
  size: MattressSize;
  kicker: string;
  h1: string;
  extraFaq?: { q: string; a: string }[];
  extraSources?: SourceRef[];
  children?: ReactNode;
}) {
  const inches = formatPairIn(size.widthIn, size.lengthIn);
  const cm = formatPairCm(size.widthIn, size.lengthIn);
  const faqs = [
    {
      q: `What are ${size.name.toLowerCase()} mattress dimensions in inches?`,
      a: `${inches} (${size.widthIn} in wide by ${size.lengthIn} in long).`,
    },
    {
      q: `What are ${size.name.toLowerCase()} mattress dimensions in cm?`,
      a: `${cm}, converting each inch at 2.54 cm.`,
    },
    ...(extraFaq ?? []),
  ];
  const sources = [size.source, ...(extraSources ?? [])];

  return (
    <main id="content">
      <div className="wrap">
        <JsonLd data={faqJsonLd(faqs)} />
        <p className="kicker">{kicker}</p>
        <div className="answer-block">
          <span className="answer-num">{inches.replace(" in", "")}</span>
          <span className="answer-unit">inches (W × L)</span>
          <p className="answer-eq">{cm}</p>
        </div>
        <h1>{h1}</h1>
        <p className="lede">
          A US {size.name.toLowerCase()} mattress is{" "}
          <strong>{size.widthIn} inches wide by {size.lengthIn} inches long</strong>{" "}
          ({cm}). {size.summary}
        </p>
        <dl className="eq-grid cols-4">
          <div className="eq">
            <dt>Width</dt>
            <dd>{size.widthIn} in</dd>
          </div>
          <div className="eq">
            <dt>Length</dt>
            <dd>{size.lengthIn} in</dd>
          </div>
          <div className="eq">
            <dt>Width (cm)</dt>
            <dd>{(size.widthIn * 2.54).toFixed(1)}</dd>
          </div>
          <div className="eq">
            <dt>Length (cm)</dt>
            <dd>{(size.lengthIn * 2.54).toFixed(1)}</dd>
          </div>
        </dl>
        <Footprint widthIn={size.widthIn} lengthIn={size.lengthIn} label={size.name} />
        {size.variant ? (
          <p className="warn">
            Manufacturer variant: {size.variant.widthIn} × {size.variant.lengthIn} in.{" "}
            {size.variant.note}
          </p>
        ) : null}
        {children}
        <h2>US size chart</h2>
        <SizeTable sizes={US_SIZES} caption="Better Sleep Council named sizes" highlightId={size.id} />
        <WidthScale highlight={size.id} />
        <h2>FAQ</h2>
        <Faq items={faqs} />
        <p>
          Next:{" "}
          <Link href="/sheet-fit">sheet fit / pocket depth</Link> ·{" "}
          <Link href="/us-vs-uk-eu-mattress-sizes">US vs UK/EU</Link> ·{" "}
          <Link href="/">full chart</Link>
        </p>
        <SourcesNote items={sources} />
      </div>
    </main>
  );
}
