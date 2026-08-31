/** 1 inch = 2.54 cm exactly (international inch). */
export const IN_TO_CM = 2.54;

export function inToCm(inches: number, digits = 1): number {
  const n = inches * IN_TO_CM;
  const f = 10 ** digits;
  return Math.round(n * f) / f;
}

export function formatInch(n: number): string {
  if (n === 27.25) return "27¼";
  if (n === 51.625) return "51⅝";
  if (n === 52.375) return "52⅜";
  if (Number.isInteger(n)) return String(n);
  return String(n);
}

export function formatPairIn(width: number, length: number): string {
  return `${formatInch(width)} × ${formatInch(length)} in`;
}

export function formatPairCm(widthIn: number, lengthIn: number): string {
  return `${inToCm(widthIn)} × ${inToCm(lengthIn)} cm`;
}

export function formatPairMmFromMm(widthMm: number, lengthMm: number): string {
  return `${widthMm} × ${lengthMm} mm`;
}

export type SourceRef = {
  label: string;
  href: string;
  note: string;
};

export type MattressSize = {
  id: string;
  name: string;
  aka: string[];
  href: string;
  /** Primary width in inches from the cited source. */
  widthIn: number;
  /** Primary length in inches from the cited source. */
  lengthIn: number;
  /** Optional manufacturer variant (do not treat as a second standard). */
  variant?: { widthIn: number; lengthIn: number; note: string };
  areaSqIn: number;
  summary: string;
  source: SourceRef;
};

export const SOURCES = {
  bsc: {
    label: "Better Sleep Council (ISPA)",
    href: "https://bettersleep.org/mattress-sizes/",
    note: "Consumer size chart from the Better Sleep Council, sponsored by the International Sleep Products Association (ISPA). ISPA also sells members-only Voluntary Dimensional Guidelines; those figures are not reproduced here.",
  },
  tempur: {
    label: "Tempur-Pedic TEMPUR-Cloud measurements",
    href: "https://www.tempurpedic.com/shop-mattresses/tempur-cloud-mattress/v/3882/",
    note: "Manufacturer product spec. Tempur-Pedic lists Twin 38×74, Full 53×74, Queen 60×80, King 76×80, CA King 72×84. Individual mattresses may vary.",
  },
  cfr1241: {
    label: "16 CFR Part 1241 / ASTM F2933",
    href: "https://www.ecfr.gov/current/title-16/chapter-II/subchapter-B/part-1241",
    note: "U.S. CPSC safety standard for crib mattresses. Full-size crib mattresses must measure at least 27¼ in (690 mm) wide and 51⅝ in (1310 mm) long. Corner gap with a test sheet must not exceed 3.15 in (80.0 mm).",
  },
  cpscCrib: {
    label: "CPSC full-size crib interior dimensions",
    href: "https://www.cpsc.gov/Business--Manufacturing/Business-Education/Business-Guidance/Full-Size-Baby-Cribs",
    note: "A full-size baby crib has interior dimensions of 28 ± ⅝ in (71 ± 1.6 cm) wide by 52⅜ ± ⅝ in (133 ± 1.6 cm) long.",
  },
  nbfSizes: {
    label: "National Bed Federation (UK) standard sizes",
    href: "https://www.bedfed.org.uk/directory/product-search/finished-products/",
    note: "NBF lists standard UK sizes as single 90×190 cm, double 135×190 cm, king 150×200 cm, and super king 180×200 cm.",
  },
  nbfTol: {
    label: "National Bed Federation size tolerances",
    href: "https://www.bedfed.org.uk/resources/regulations-standards/",
    note: "NBF: there is no legal UK standard on size tolerances; accepted industry practice is ±20 mm on stated length and width.",
  },
  nbfCourse: {
    label: "National Bed Federation bed-size table",
    href: "https://www.bedfed.org.uk/download/24018/",
    note: "NBF training table: Small Single 75×190 cm, Single 90×190 cm, Small Double 120×190 cm, Double 135×190 cm, King 150×200 cm, Super King 180×200 cm. European column includes 90×200, 140×200, 160×200 cm.",
  },
  ikeaEu: {
    label: "IKEA (Switzerland) mattress sizes",
    href: "https://www.ikea.com/ch/en/customer-service/knowledge/articles/43ee8e12-92db-4f57-bfcc-c6ebg37fbbd7.html",
    note: "IKEA lists standard mattress sizes 80, 90, 140, 160 and 180×200 cm (continental/EU retail set).",
  },
  ikeaDvala: {
    label: "IKEA DVALA fitted sheet",
    href: "https://www.ikea.com/ph/en/p/dvala-fitted-sheet-gray-20621249/",
    note: "Manufacturer spec: fits mattresses with thickness up to 10 in / 26 cm. DVALA is sold in metric footprints including 140×200 and 160×200 cm.",
  },
  ikeaDvalaSizes: {
    label: "IKEA DVALA size list (incl. 160×200 cm)",
    href: "https://www.ikea.com/jp/en/p/dvala-fitted-sheet-blue-80615410/",
    note: "DVALA fitted sheets are offered in 90×200, 120×200, 140×200, and 160×200 cm, among other regional SKUs.",
  },
  lippertBlog: {
    label: "Lippert RV mattress size guide",
    href: "https://www.lippert.com/blog/rv-mattress-sizes",
    note: "Manufacturer guide: RV King 76×80, Narrow King 72×80, Queen 60×80, Short Queen 60×75. Bunk sizes listed as common measurements (28×75, 30×75, 30×80, 32×74, 34×75, 35×79 in) — not a single standard.",
  },
  lippertShortQueen: {
    label: "Lippert Wander & Rest Short Queen",
    href: "https://www.lippert.com/wander-rest-standard-rv-mattress-short-queen-60in-x-75in-x-8in-2025075429-2025075429",
    note: "Manufacturer listing: Short Queen 60 in wide × 75 in long (also Queen 60×80, Narrow King 72×80, King 76×80).",
  },
  brooklinen: {
    label: "Brooklinen Luxe Core fitted sheet pocket depth",
    href: "https://www.amazon.ca/Brooklinen-Luxe-Piece-Bed-Sheet/dp/B07P97H44R",
    note: "Manufacturer listing for Brooklinen Luxe Core sheet set: fitted sheet pocket depth 16 in. Pocket depth is a sheet-cut spec, not a mattress-size standard.",
  },
} as const satisfies Record<string, SourceRef>;

export const US_SIZES: MattressSize[] = [
  {
    id: "twin",
    name: "Twin",
    aka: ["Single"],
    href: "/twin-bed-dimensions",
    widthIn: 38,
    lengthIn: 75,
    variant: {
      widthIn: 38,
      lengthIn: 74,
      note: "Tempur-Pedic TEMPUR-Cloud lists Twin 38×74 in.",
    },
    areaSqIn: 38 * 75,
    summary: "Narrowest common adult size. Same length as a full; 5 in shorter than queen/king.",
    source: SOURCES.bsc,
  },
  {
    id: "twin-xl",
    name: "Twin XL",
    aka: ["Twin extra long"],
    href: "/twin-xl-mattress-dimensions",
    widthIn: 38,
    lengthIn: 80,
    areaSqIn: 38 * 80,
    summary: "Twin width, queen/king length. Two Twin XLs equal a US king (split king).",
    source: SOURCES.bsc,
  },
  {
    id: "full",
    name: "Full",
    aka: ["Double"],
    href: "/full-mattress-dimensions",
    widthIn: 53,
    lengthIn: 75,
    variant: {
      widthIn: 53,
      lengthIn: 74,
      note: "Tempur-Pedic TEMPUR-Cloud lists Full 53×74 in. Retail charts often print 54×75; the sourced figures here are 53×75 (BSC) and 53×74 (Tempur-Pedic).",
    },
    areaSqIn: 53 * 75,
    summary: "15 in wider than twin, same 75 in length. Tight for two adults (about 26.5 in each).",
    source: SOURCES.bsc,
  },
  {
    id: "queen",
    name: "Queen",
    aka: [],
    href: "/queen-mattress-dimensions",
    widthIn: 60,
    lengthIn: 80,
    areaSqIn: 60 * 80,
    summary: "US queen is 60×80 in. Not a UK king (150×200 cm) and not an EU 160×200 cm mattress.",
    source: SOURCES.bsc,
  },
  {
    id: "king",
    name: "King",
    aka: ["Eastern king"],
    href: "/king-mattress-dimensions",
    widthIn: 76,
    lengthIn: 80,
    areaSqIn: 76 * 80,
    summary: "Widest common US size. 4 in wider and 4 in shorter than a California king. UK king is not this size.",
    source: SOURCES.bsc,
  },
  {
    id: "cal-king",
    name: "California King",
    aka: ["Cal king"],
    href: "/california-king-mattress-dimensions",
    widthIn: 72,
    lengthIn: 84,
    areaSqIn: 72 * 84,
    summary: "4 in narrower and 4 in longer than a US king. King sheets do not fit.",
    source: SOURCES.bsc,
  },
];

export const SHORT_QUEEN: MattressSize = {
  id: "short-queen",
  name: "Short Queen",
  aka: ["RV short queen"],
  href: "/short-queen-mattress-size",
  widthIn: 60,
  lengthIn: 75,
  areaSqIn: 60 * 75,
  summary: "Queen width, 5 in shorter. Common RV footprint; not a Better Sleep Council household size.",
  source: SOURCES.lippertShortQueen,
};

export const CRIB = {
  id: "crib",
  name: "Full-size crib mattress",
  href: "/crib-mattress-size",
  minWidthIn: 27.25,
  minLengthIn: 51.625,
  minWidthMm: 690,
  minLengthMm: 1310,
  cribInteriorWidthIn: 28,
  cribInteriorLengthIn: 52.375,
  cribInteriorTolIn: 0.625,
  maxCornerGapIn: 3.15,
  maxCornerGapMm: 80,
};

export type UkEuSize = {
  id: string;
  region: "UK" | "EU";
  name: string;
  widthCm: number;
  lengthCm: number;
  source: SourceRef;
};

export const UK_SIZES: UkEuSize[] = [
  { id: "uk-small-single", region: "UK", name: "Small Single", widthCm: 75, lengthCm: 190, source: SOURCES.nbfCourse },
  { id: "uk-single", region: "UK", name: "Single", widthCm: 90, lengthCm: 190, source: SOURCES.nbfSizes },
  { id: "uk-small-double", region: "UK", name: "Small Double", widthCm: 120, lengthCm: 190, source: SOURCES.nbfCourse },
  { id: "uk-double", region: "UK", name: "Double", widthCm: 135, lengthCm: 190, source: SOURCES.nbfSizes },
  { id: "uk-king", region: "UK", name: "King", widthCm: 150, lengthCm: 200, source: SOURCES.nbfSizes },
  { id: "uk-super-king", region: "UK", name: "Super King", widthCm: 180, lengthCm: 200, source: SOURCES.nbfSizes },
];

export const EU_SIZES: UkEuSize[] = [
  { id: "eu-80", region: "EU", name: "80 × 200", widthCm: 80, lengthCm: 200, source: SOURCES.ikeaEu },
  { id: "eu-single", region: "EU", name: "90 × 200", widthCm: 90, lengthCm: 200, source: SOURCES.ikeaEu },
  { id: "eu-double", region: "EU", name: "140 × 200", widthCm: 140, lengthCm: 200, source: SOURCES.ikeaEu },
  { id: "eu-160", region: "EU", name: "160 × 200", widthCm: 160, lengthCm: 200, source: SOURCES.ikeaEu },
  { id: "eu-180", region: "EU", name: "180 × 200", widthCm: 180, lengthCm: 200, source: SOURCES.ikeaEu },
];

export type RvSize = {
  id: string;
  name: string;
  widthIn: number;
  lengthIn: number;
  href?: string;
  note: string;
  source: SourceRef;
};

export const RV_SIZES: RvSize[] = [
  {
    id: "rv-short-queen",
    name: "Short Queen",
    widthIn: 60,
    lengthIn: 75,
    href: "/short-queen-mattress-size",
    note: "Queen width, 5 in shorter than a 60×80 queen.",
    source: SOURCES.lippertShortQueen,
  },
  {
    id: "rv-queen",
    name: "RV Queen",
    widthIn: 60,
    lengthIn: 80,
    href: "/queen-mattress-dimensions",
    note: "Same footprint as a household US queen.",
    source: SOURCES.lippertBlog,
  },
  {
    id: "rv-narrow-king",
    name: "Narrow King",
    widthIn: 72,
    lengthIn: 80,
    note: "Same width as a California king, 4 in shorter. Sometimes sold as “RV king.”",
    source: SOURCES.lippertBlog,
  },
  {
    id: "rv-king",
    name: "RV King",
    widthIn: 76,
    lengthIn: 80,
    href: "/king-mattress-dimensions",
    note: "Same footprint as a household US king.",
    source: SOURCES.lippertBlog,
  },
];

export const RV_BUNK_IN: { widthIn: number; lengthIn: number }[] = [
  { widthIn: 28, lengthIn: 75 },
  { widthIn: 30, lengthIn: 75 },
  { widthIn: 30, lengthIn: 80 },
  { widthIn: 32, lengthIn: 74 },
  { widthIn: 34, lengthIn: 75 },
  { widthIn: 35, lengthIn: 79 },
];

export const NAV = [
  { href: "/", label: "Chart" },
  { href: "/queen-mattress-dimensions", label: "Queen" },
  { href: "/us-vs-uk-eu-mattress-sizes", label: "US vs UK/EU" },
  { href: "/sheet-fit", label: "Sheets" },
] as const;

export const LOOKUPS: { href: string; question: string; answer: string }[] = [
  { href: "/queen-mattress-dimensions", question: "Queen mattress dimensions", answer: "60 × 80 in" },
  { href: "/twin-bed-dimensions", question: "Twin bed dimensions", answer: "38 × 75 in" },
  { href: "/twin-xl-mattress-dimensions", question: "Twin XL mattress dimensions", answer: "38 × 80 in" },
  { href: "/full-mattress-dimensions", question: "Full / double mattress dimensions", answer: "53 × 75 in" },
  { href: "/king-mattress-dimensions", question: "King mattress dimensions", answer: "76 × 80 in" },
  { href: "/california-king-mattress-dimensions", question: "California king dimensions", answer: "72 × 84 in" },
  { href: "/king-vs-california-king", question: "King vs California king", answer: "76×80 vs 72×84" },
  { href: "/short-queen-mattress-size", question: "Short queen mattress size", answer: "60 × 75 in" },
  { href: "/rv-mattress-sizes", question: "RV mattress sizes", answer: "60×75 and others" },
  { href: "/crib-mattress-size", question: "Crib mattress size", answer: "≥ 27¼ × 51⅝ in" },
  { href: "/us-vs-uk-eu-mattress-sizes", question: "US vs UK/EU mattress sizes", answer: "UK king ≠ US king" },
  { href: "/sheet-fit", question: "Sheet fit / pocket depth", answer: "Queen sheets = 60×80" },
];

export const ALL_PATHS = [
  "/",
  ...LOOKUPS.map((item) => item.href),
] as const;

export function cmToIn(cm: number, digits = 2): number {
  const n = cm / IN_TO_CM;
  const f = 10 ** digits;
  return Math.round(n * f) / f;
}

export function formatCmPair(widthCm: number, lengthCm: number): string {
  return `${widthCm} × ${lengthCm} cm`;
}

export function formatCmAsIn(widthCm: number, lengthCm: number): string {
  return `${cmToIn(widthCm, 1)} × ${cmToIn(lengthCm, 1)} in`;
}
