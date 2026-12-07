export type MapPin = { id: string; title: string; subtitle?: string; latitude: number; longitude: number };

export type MapFocus = { latitude: number; longitude: number; delta: number };

export type CountryMapProps = {
  focus: MapFocus;
  countries?: { code: string; name: string; latitude: number; longitude: number }[];
  interactive?: boolean;
};
