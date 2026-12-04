import type { ImageSourcePropType } from "react-native";

export type ProfileUser = {
  name: string;
  handle: string;
  followers: number;
  following: number;
};

export type ProfileTrip = {
  title: string;
  daysLeft: number;
  dates: string;
  placesCount: number;
  image: ImageSourcePropType;
};
