import type { ImageSourcePropType } from "react-native";

export type ItineraryDay = {
  id: string;
  chip: string;
  title: string;
};

export type ItineraryPlace = {
  id: number;
  name: string;
  hours: string;
  category: string;
  image: ImageSourcePropType;
};

export type RecommendedPlace = {
  name: string;
  image: ImageSourcePropType;
};
