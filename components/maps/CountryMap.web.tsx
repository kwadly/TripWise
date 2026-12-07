import type { CountryMapProps } from "@/components/maps/types";

export default function CountryMap({ focus, interactive = true }: CountryMapProps) {
  const zoom = Math.max(2, Math.min(15, Math.round(Math.log2(360 / focus.delta))));
  return (
    <iframe
      title="Map"
      src={`https://maps.google.com/maps?q=${focus.latitude},${focus.longitude}&z=${zoom}&output=embed`}
      style={{ flex: 1, width: "100%", height: "100%", border: 0, pointerEvents: interactive ? "auto" : "none" }}
    />
  );
}
