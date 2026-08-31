import Link from "next/link";
import type { MattressSize } from "@/lib/sizes";
import { formatPairIn, US_SIZES } from "@/lib/sizes";

const MAX_WIDTH = 76;

export function WidthScale({ highlight }: { highlight?: string }) {
  return (
    <div className="scale" role="img" aria-label="Relative mattress widths">
      {US_SIZES.map((size) => (
        <div className="scale-row" key={size.id}>
          <Link href={size.href}>{size.name}</Link>
          <div
            className={highlight === size.id ? "scale-bar" : "scale-bar is-alt"}
            style={{ width: `${(size.widthIn / MAX_WIDTH) * 100}%` }}
          />
          <span className="scale-label">{formatPairIn(size.widthIn, size.lengthIn)}</span>
        </div>
      ))}
    </div>
  );
}

export function Footprint({
  widthIn,
  lengthIn,
  label,
}: {
  widthIn: number;
  lengthIn: number;
  label: string;
}) {
  const max = 84;
  const w = (widthIn / max) * 100;
  const h = (lengthIn / max) * 100;
  const x = (100 - w) / 2;
  const y = (100 - h) / 2;
  return (
    <div className="plan">
      <svg viewBox="0 0 100 115" role="img" aria-label={`${label} footprint ${widthIn} by ${lengthIn} inches`}>
        <rect x="0" y="0" width="100" height="115" fill="#f7f3ea" stroke="#d4cbb8" />
        <rect
          x={x}
          y={y}
          width={w}
          height={h}
          fill="#9b3416"
          fillOpacity="0.18"
          stroke="#9b3416"
          strokeWidth="1.2"
        />
        <text x="50" y="108" textAnchor="middle" fontSize="8" fill="#5e564c">
          {label} · {widthIn}×{lengthIn} in
        </text>
      </svg>
    </div>
  );
}

export function SizeTable({
  sizes,
  caption,
  highlightId,
}: {
  sizes: MattressSize[];
  caption: string;
  highlightId?: string;
}) {
  return (
    <div className="table-wrap">
      <table>
        <caption>{caption}</caption>
        <thead>
          <tr>
            <th>Size</th>
            <th>Inches</th>
            <th>Centimetres</th>
            <th>Area</th>
          </tr>
        </thead>
        <tbody>
          {sizes.map((size) => (
            <tr key={size.id} className={highlightId === size.id ? "is-hit" : undefined}>
              <td>
                <Link href={size.href}>{size.name}</Link>
                {size.aka.length ? ` (${size.aka.join(", ")})` : ""}
              </td>
              <td>
                {size.widthIn} × {size.lengthIn}
              </td>
              <td>
                {(size.widthIn * 2.54).toFixed(1)} × {(size.lengthIn * 2.54).toFixed(1)}
              </td>
              <td>
                {size.areaSqIn.toLocaleString("en-US")} in²
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
