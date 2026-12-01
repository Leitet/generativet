export function nodeText(node: unknown): string {
  if (node == null) return "";
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (typeof node === "object" && "#text" in node) {
    const value = (node as { "#text"?: unknown })["#text"];
    return value == null ? "" : String(value);
  }
  return "";
}

export function nodeAttr(node: unknown, name: string): string {
  if (!node || typeof node !== "object") return "";
  const value = (node as Record<string, unknown>)[`@_${name}`];
  return value == null ? "" : String(value);
}

export function stripHtml(value: string): string {
  return value
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/p>/gi, "\n")
    .replace(/<\/(li|h\d|div|blockquote)>/gi, "\n")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&quot;/gi, '"')
    .replace(/&#0?39;|&#x27;/gi, "'")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{2,}/g, "\n")
    .replace(/[ \t]{2,}/g, " ")
    .trim();
}

export function firstParagraph(raw: string): string {
  const match = raw.match(/<p[^>]*>([\s\S]*?)<\/p>/i);
  const chunk = match ? match[1] : raw;
  const plain = stripHtml(chunk);
  const line = plain.split("\n").map((part) => part.trim()).find(Boolean);
  return line ?? plain;
}

export function excerpt(plain: string, max = 180): string {
  const clean = plain.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max);
  const lastSpace = cut.lastIndexOf(" ");
  const base = lastSpace > max * 0.6 ? cut.slice(0, lastSpace) : cut;
  return `${base}…`;
}

export function metaDescription(plain: string, max = 160): string {
  return excerpt(plain, max);
}

export function toShownotesHtml(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return "";
  if (/<\/?[a-z][\s\S]*>/i.test(trimmed)) return trimmed;
  const escaped = trimmed
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
  return escaped
    .split(/\n{2,}/)
    .map((paragraph) => `<p>${paragraph.replace(/\n/g, "<br />")}</p>`)
    .join("");
}

export function formatDuration(hms: string): string {
  const parts = hms.split(":").map((part) => Number(part));
  if (parts.length < 2 || parts.some((part) => Number.isNaN(part))) return hms;
  const [hours = 0, minutes = 0] = parts;
  if (hours > 0 && minutes > 0) return `${hours} tim ${minutes} min`;
  if (hours > 0) return `${hours} tim`;
  return `${minutes} min`;
}

export function toIsoDuration(hms: string): string | undefined {
  const parts = hms.split(":").map((part) => Number(part));
  if (parts.length < 2 || parts.some((part) => Number.isNaN(part))) return undefined;
  const [hours = 0, minutes = 0, seconds = 0] = parts;
  return `PT${hours}H${minutes}M${seconds}S`;
}

const dateFormatter = new Intl.DateTimeFormat("sv-SE", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "Europe/Stockholm",
});

const yearFormatter = new Intl.DateTimeFormat("sv-SE", {
  year: "numeric",
  timeZone: "Europe/Stockholm",
});

export function formatSwedishDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return dateFormatter.format(date);
}

export function stockholmYear(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  return yearFormatter.format(date);
}

export function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return "";
  const megabytes = bytes / (1024 * 1024);
  return `${megabytes.toLocaleString("sv-SE", { maximumFractionDigits: 0 })} MB`;
}
