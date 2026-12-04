import { SAMPLE_GUIDE_ID } from "@/constants/sampleIds";
import type { Category, Listing, PhotoCardItem } from "@/features/khaled-explore/types";

export const SAMPLE_CATEGORIES: Category[] = [
  { id: "restaurants", label: "Restaurants", emoji: "🍽️" },
  { id: "attractions", label: "Attractions", emoji: "📍" },
  { id: "cafes", label: "Cafes", emoji: "☕" },
  { id: "photo-spots", label: "Photo spots", emoji: "📸" },
];

export const SAMPLE_FEATURED_LISTING: Listing = {
  id: "best-attractions",
  title: "Best attractions in New York City",
  image: require("@/assets/images/khaled-explore/central-park.jpg"),
  source: { label: "Most often-seen on the web", badge: "★" },
};

export const SAMPLE_TOP_SEARCHES: PhotoCardItem[] = [
  {
    id: "steakhouse",
    title: "Steakhouse",
    image: require("@/assets/images/khaled-explore/steak.jpg"),
  },
  {
    id: "korean",
    title: "Korean restaurant",
    image: require("@/assets/images/khaled-explore/ramen.jpg"),
  },
  {
    id: "deli",
    title: "Deli",
    image: require("@/assets/images/khaled-explore/bagel.jpg"),
    route: `/guides/${SAMPLE_GUIDE_ID}`,
  },
];

export const SAMPLE_POPULAR_LISTINGS: Listing[] = [
  {
    id: "five-day",
    title: "5-Day New York City Itinerary",
    image: require("@/assets/images/khaled-explore/central-park.jpg"),
    source: { label: "Most popular travel itinerary", badge: "★" },
  },
  {
    id: "week-in-nyc",
    title: "🦔 A week in New York City, USA",
    image: require("@/assets/images/khaled-explore/manhattan.jpg"),
    author: { name: "Allan", likes: 651, views: 121282 },
  },
  {
    id: "nyc-guide",
    title: "New York City Guide",
    image: require("@/assets/images/khaled-explore/empire-state.jpg"),
    author: { name: "Lizzy", likes: 283, views: 93670 },
  },
  {
    id: "nyc-food-guide",
    title: "New York City Food Guide",
    image: require("@/assets/images/khaled-explore/chrysler.jpg"),
    author: { name: "Marcus", likes: 64, views: 10242 },
  },
];

export const SAMPLE_MULTI_CITY_STOPS: PhotoCardItem[] = [
  {
    id: "washington",
    title: "Washington DC",
    subtitle: "New York City to",
    image: require("@/assets/images/khaled-explore/washington.jpg"),
  },
  {
    id: "philadelphia",
    title: "Philadelphia",
    subtitle: "New York City to",
    image: require("@/assets/images/khaled-explore/philadelphia.jpg"),
  },
  {
    id: "boston",
    title: "Boston",
    subtitle: "New York City to",
    image: require("@/assets/images/khaled-explore/boston.jpg"),
  },
];

export const SAMPLE_MORE_LISTINGS: Listing[] = [
  {
    id: "what-to-see",
    title: "What to See & Do in NYC: The Ultimate Itinerary for Visitors",
    image: require("@/assets/images/khaled-explore/statue-of-liberty.jpg"),
    source: { label: "New York City 4 days itinerary", badge: "N" },
  },
  {
    id: "seven-day",
    title: "▷ The Ultimate 7 Day New York Itinerary 2019",
    image: require("@/assets/images/khaled-explore/high-line.jpg"),
    source: { label: "New York City 7 days itinerary", badge: "N" },
  },
  {
    id: "tripadvisor",
    title: "Top things to do in New York City",
    image: require("@/assets/images/khaled-explore/new-york.jpg"),
    source: { label: "Tripadvisor Top 20", badge: "T" },
  },
  {
    id: "lonely-planet",
    title: "Top things to do in New York City, USA",
    image: require("@/assets/images/khaled-explore/central-park.jpg"),
    source: { label: "Lonely Planet’s Top Choices", badge: "L" },
  },
  {
    id: "one-day",
    title: "If you only have a day",
    image: require("@/assets/images/khaled-explore/brooklyn-bridge.jpg"),
    source: { label: "Most-visited by Google users", badge: "G" },
  },
];
