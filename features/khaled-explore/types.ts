import type { ImageSourcePropType } from "react-native";
import type { Href } from "expo-router";

export type Category = {
  id: string;
  label: string;
  emoji: string;
};

export type PhotoCardItem = {
  id: string;
  title: string;
  subtitle?: string;
  image: ImageSourcePropType;
  route?: Href;
};

export type Listing = {
  id: string;
  title: string;
  image: ImageSourcePropType;
  source?: { label: string; badge: string };
  author?: { name: string; likes: number; views: number };
};
