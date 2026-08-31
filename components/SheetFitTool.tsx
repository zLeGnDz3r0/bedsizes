"use client";

import { useMemo, useState } from "react";
import { cmToIn, EU_SIZES, SHORT_QUEEN, US_SIZES } from "@/lib/sizes";

type Target = {
  id: string;
  label: string;
  widthIn: number;
  lengthIn: number;
};

const SHEETS: Target[] = [
  ...US_SIZES.map((s) => ({
    id: s.id,
    label: `US ${s.name} sheets (${s.widthIn}×${s.lengthIn} in)`,
    widthIn: s.widthIn,
    lengthIn: s.lengthIn,
  })),
  {
    id: "short-queen",
    label: "Short queen sheets (60×75 in)",
    widthIn: SHORT_QUEEN.widthIn,
    lengthIn: SHORT_QUEEN.lengthIn,
  },
  {
    id: "eu-160",
    label: "160×200 cm sheets (IKEA/EU)",
    widthIn: cmToIn(160, 2),
    lengthIn: cmToIn(200, 2),
  },
  {
    id: "uk-king",
    label: "UK king sheets (150×200 cm)",
    widthIn: cmToIn(150, 2),
    lengthIn: cmToIn(200, 2),
  },
];

const BEDS: Target[] = [
  ...US_SIZES.map((s) => ({
    id: `bed-${s.id}`,
    label: `US ${s.name} ${s.widthIn}×${s.lengthIn} in`,
    widthIn: s.widthIn,
    lengthIn: s.lengthIn,
  })),
  {
    id: "bed-short-queen",
    label: "Short queen 60×75 in",
    widthIn: SHORT_QUEEN.widthIn,
    lengthIn: SHORT_QUEEN.lengthIn,
  },
  ...EU_SIZES.filter((s) => s.widthCm >= 140).map((s) => ({
    id: `bed-${s.id}`,
    label: `${s.name} cm`,
    widthIn: cmToIn(s.widthCm, 2),
    lengthIn: cmToIn(s.lengthCm, 2),
  })),
  {
    id: "bed-uk-king",
    label: "UK king 150×200 cm",
    widthIn: cmToIn(150, 2),
    lengthIn: cmToIn(200, 2),
  },
];

function verdict(sheet: Target, bed: Target): { cls: string; text: string } {
  const dw = +(sheet.widthIn - bed.widthIn).toFixed(2);
  const dl = +(sheet.lengthIn - bed.lengthIn).toFixed(2);
  const absW = Math.abs(dw);
  const absL = Math.abs(dl);
  if (absW <= 0.4 && absL <= 0.4) {
    return { cls: "fit-ok", text: "Match. Same footprint (within 0.4 in)." };
  }
  if (dw < -1 || dl < -1) {
    return {
      cls: "fit-no",
      text: `Sheets are smaller: ${dw.toFixed(1)} in width, ${dl.toFixed(1)} in length. Fitted sheets this size typically will not cover the mattress.`,
    };
  }
  if (dw > 1 || dl > 1) {
    return {
      cls: "fit-no",
      text: `Sheets are larger: +${dw.toFixed(1)} in width, +${dl.toFixed(1)} in length. They may go on but will wrinkle or slip.`,
    };
  }
  return {
    cls: "fit-ok",
    text: `Close: ${dw >= 0 ? "+" : ""}${dw.toFixed(1)} in width, ${dl >= 0 ? "+" : ""}${dl.toFixed(1)} in length. Expect a tight or slightly loose fit — measure the actual mattress.`,
  };
}

export function SheetFitTool() {
  const [sheetId, setSheetId] = useState("queen");
  const [bedId, setBedId] = useState("bed-queen");
  const sheet = SHEETS.find((s) => s.id === sheetId) ?? SHEETS[3];
  const bed = BEDS.find((s) => s.id === bedId) ?? BEDS[3];
  const result = useMemo(() => verdict(sheet, bed), [sheet, bed]);

  return (
    <div>
      <form className="sheet-form" onSubmit={(e) => e.preventDefault()}>
        <label className="field">
          Sheet size
          <select value={sheetId} onChange={(e) => setSheetId(e.target.value)}>
            {SHEETS.map((s) => (
              <option key={s.id} value={s.id}>
                {s.label}
              </option>
            ))}
          </select>
        </label>
        <label className="field">
          Mattress
          <select value={bedId} onChange={(e) => setBedId(e.target.value)}>
            {BEDS.map((s) => (
              <option key={s.id} value={s.id}>
                {s.label}
              </option>
            ))}
          </select>
        </label>
      </form>
      <p className={result.cls}>{result.text}</p>
      <p className="note">
        Sheet: {sheet.widthIn} × {sheet.lengthIn} in. Mattress: {bed.widthIn} ×{" "}
        {bed.lengthIn} in. Pocket depth is separate — a matching footprint still
        needs enough pocket for mattress thickness.
      </p>
    </div>
  );
}
