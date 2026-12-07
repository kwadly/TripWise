export const CAIRO = { latitude: 30.0444, longitude: 31.2357 };

export const WORLD = { latitude: 25, longitude: 15, delta: 100 };

export function centerOn(points: { latitude: number; longitude: number }[]) {
  if (!points.length) return WORLD;
  const avg = (key: "latitude" | "longitude") => points.reduce((sum, p) => sum + p[key], 0) / points.length;
  return { latitude: Math.max(-35, Math.min(35, avg("latitude"))), longitude: avg("longitude"), delta: WORLD.delta };
}

export const flagOf = (code: string) => String.fromCodePoint(...[...code].map((c) => 0x1f1e6 + c.charCodeAt(0) - 65));

export const worldShare = (count: number) => Math.round((count / 195) * 100);
