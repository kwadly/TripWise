import * as Location from "expo-location";
import type { Point } from "@/lib/types";

export async function getCurrentLocation(): Promise<Point> {
  const { status } = await Location.requestForegroundPermissionsAsync();
  if (status !== "granted") throw new Error("Location permission was denied. Allow it in settings to see places near you.");
  const last = await Location.getLastKnownPositionAsync();
  const pos = last ?? (await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced }));
  return { latitude: pos.coords.latitude, longitude: pos.coords.longitude };
}
