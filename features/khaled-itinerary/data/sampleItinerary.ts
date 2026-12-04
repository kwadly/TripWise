import type {
  ItineraryDay,
  ItineraryPlace,
  RecommendedPlace,
} from "@/features/khaled-itinerary/types";

export const SAMPLE_DAYS: ItineraryDay[] = [
  { id: "wed", chip: "Wed 10/21", title: "Wed 10/21" },
  { id: "thu", chip: "Thu 10/22", title: "Thu 10/22" },
  { id: "fri", chip: "Fri 10/23", title: "Fri 10/23" },
  { id: "sat", chip: "Sat 10/24", title: "Sat 10/24" },
  { id: "sun", chip: "Sun 10/25", title: "Sun 10/25" },
  { id: "mon", chip: "Mon 10/26", title: "Mon 10/26" },
  { id: "tue", chip: "Tue 10/27", title: "Tue 10/27" },
];

export const SAMPLE_PLACES: ItineraryPlace[] = [
  {
    id: 1,
    name: "Steve’s Authentic Key Lime Pie",
    hours: "Open 12–6:30PM",
    category: "Pie shop",
    image: require("@/assets/images/khaled-itinerary/key-lime-pie.webp"),
  },
];

export const SAMPLE_RECOMMENDED: RecommendedPlace[] = [
  {
    name: "Central Park",
    image: require("@/assets/images/khaled-explore/central-park.jpg"),
  },
  {
    name: "9/11 Memorial Museum",
    image: require("@/assets/images/khaled-itinerary/memorial-museum.webp"),
  },
];
