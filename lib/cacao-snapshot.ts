import raw from "@/data/cacao-snapshot.json";

/**
 * Weekly Cameroon cacao & EUDR snapshot.
 *
 * Edit `data/cacao-snapshot.json` only. The homepage renders this module and
 * does not hard-code prices, dates, or the market note. Separate paragraphs
 * in `marketNote` with a blank line.
 */

const FORBIDDEN_CLAIMS = [/eudr[-\s]?ready/i, /oncc[-\s]?registered/i];

export type SnapshotQuote = {
  id: string;
  venue: string;
  asOf: string;
  value: string;
  change?: string;
  detail?: string;
};

export type SnapshotPoint = {
  basis: string;
  value: string;
};

export type CacaoSnapshot = {
  schemaVersion: 1;
  issue: { label: string; note: string };
  quotes: SnapshotQuote[];
  origin: { label: string; asOf: string; points: SnapshotPoint[] };
  eudr: { label: string; regulation: string; headline: string; detail: string };
  marketNote: string;
  sources: string;
  disclaimer: string;
};

export type QuoteDirection = "up" | "down" | "flat";

export function quoteDirection(change: string | undefined): QuoteDirection | null {
  if (!change) return null;
  const trimmed = change.trim();
  if (trimmed.startsWith("+")) return "up";
  if (trimmed.startsWith("-") || trimmed.startsWith("−")) return "down";
  return "flat";
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function fail(path: string, message: string): never {
  throw new Error(`data/cacao-snapshot.json: ${path} ${message}`);
}

function requiredString(obj: Record<string, unknown>, key: string, path: string): string {
  const value = obj[key];
  if (typeof value !== "string" || value.trim() === "") {
    fail(`${path}.${key}`, "must be a non-empty string");
  }
  return value.trim();
}

function optionalString(obj: Record<string, unknown>, key: string, path: string): string | undefined {
  if (!(key in obj) || obj[key] === undefined || obj[key] === null) return undefined;
  const value = obj[key];
  if (typeof value !== "string") fail(`${path}.${key}`, "must be a string when present");
  const trimmed = value.trim();
  return trimmed === "" ? undefined : trimmed;
}

function rejectForbiddenClaims(text: string, path: string) {
  for (const pattern of FORBIDDEN_CLAIMS) {
    if (pattern.test(text)) {
      fail(path, "must not claim Elementum is EUDR-ready or ONCC-registered");
    }
  }
}

function parseQuote(value: unknown, index: number): SnapshotQuote {
  const path = `quotes[${index}]`;
  if (!isRecord(value)) fail(path, "must be an object");
  const quote: SnapshotQuote = {
    id: requiredString(value, "id", path),
    venue: requiredString(value, "venue", path),
    asOf: requiredString(value, "asOf", path),
    value: requiredString(value, "value", path),
    change: optionalString(value, "change", path),
    detail: optionalString(value, "detail", path),
  };
  rejectForbiddenClaims(`${quote.venue} ${quote.value} ${quote.detail ?? ""}`, path);
  return quote;
}

function parsePoint(value: unknown, index: number): SnapshotPoint {
  const path = `origin.points[${index}]`;
  if (!isRecord(value)) fail(path, "must be an object");
  return {
    basis: requiredString(value, "basis", path),
    value: requiredString(value, "value", path),
  };
}

function parseSnapshot(data: unknown): CacaoSnapshot {
  if (!isRecord(data)) fail("(root)", "must be an object");
  if (data.schemaVersion !== 1) fail("schemaVersion", "must be 1");

  if (!isRecord(data.issue)) fail("issue", "must be an object");
  const issue = {
    label: requiredString(data.issue, "label", "issue"),
    note: requiredString(data.issue, "note", "issue"),
  };

  if (!Array.isArray(data.quotes) || data.quotes.length === 0) {
    fail("quotes", "must be a non-empty array");
  }
  const quotes = data.quotes.map(parseQuote);
  const ids = new Set(quotes.map((quote) => quote.id));
  if (ids.size !== quotes.length) fail("quotes", "ids must be unique");

  if (!isRecord(data.origin)) fail("origin", "must be an object");
  if (!Array.isArray(data.origin.points) || data.origin.points.length === 0) {
    fail("origin.points", "must be a non-empty array");
  }
  const points = data.origin.points.map(parsePoint);
  const bases = new Set(points.map((point) => point.basis));
  if (bases.size !== points.length) fail("origin.points", "basis labels must be unique");
  const origin = {
    label: requiredString(data.origin, "label", "origin"),
    asOf: requiredString(data.origin, "asOf", "origin"),
    points,
  };

  if (!isRecord(data.eudr)) fail("eudr", "must be an object");
  const eudr = {
    label: requiredString(data.eudr, "label", "eudr"),
    regulation: requiredString(data.eudr, "regulation", "eudr"),
    headline: requiredString(data.eudr, "headline", "eudr"),
    detail: requiredString(data.eudr, "detail", "eudr"),
  };

  const marketNote = requiredString(data, "marketNote", "(root)");
  const sources = requiredString(data, "sources", "(root)");
  const disclaimer = requiredString(data, "disclaimer", "(root)");

  const visible = [issue.label, issue.note, origin.label, eudr.headline, eudr.detail, marketNote, sources, disclaimer].join(
    "\n",
  );
  rejectForbiddenClaims(visible, "(copy)");

  return { schemaVersion: 1, issue, quotes, origin, eudr, marketNote, sources, disclaimer };
}

export const cacaoSnapshot = parseSnapshot(raw);
