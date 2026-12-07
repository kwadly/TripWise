const DAY_MS = 86_400_000;

export const toISODate = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

export const parseISODate = (iso: string) => {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d);
};

export const isISODate = (value: string) =>
  /^\d{4}-\d{2}-\d{2}$/.test(value) && toISODate(parseISODate(value)) === value;

export const addDays = (iso: string, days: number) => {
  const d = parseISODate(iso);
  d.setDate(d.getDate() + days);
  return toISODate(d);
};

export const daysBetween = (from: string, to: string) =>
  Math.round((parseISODate(to).getTime() - parseISODate(from).getTime()) / DAY_MS);

export const tripDays = (start: string, end: string) =>
  Array.from({ length: Math.max(daysBetween(start, end) + 1, 0) }, (_, i) => addDays(start, i));

export const formatDayChip = (iso: string) =>
  parseISODate(iso).toLocaleDateString("en-US", { weekday: "short", month: "numeric", day: "numeric" }).replace(",", "");

export const formatShort = (iso: string) =>
  parseISODate(iso).toLocaleDateString("en-US", { month: "short", day: "numeric" });

export const formatRange = (start: string, end: string) => `${formatShort(start)} – ${formatShort(end)}`;

export function tripStatus(start: string, end: string, today = toISODate(new Date())) {
  const untilStart = daysBetween(today, start);
  if (untilStart > 0) return `${untilStart} day${untilStart === 1 ? "" : "s"} left`;
  if (daysBetween(today, end) >= 0) return "Happening now";
  return "Past trip";
}
