import type { ProfileTrip, ProfileUser } from "@/features/khaled-profile/types";

export const SAMPLE_USER: ProfileUser = {
  name: "Geronimo Grands",
  handle: "@geronimo37",
  followers: 0,
  following: 0,
};

export const SAMPLE_TRIP: ProfileTrip = {
  title: "Trip to New York City",
  daysLeft: 7,
  dates: "Oct 21 – Oct 27",
  placesCount: 0,
  image: require("@/assets/images/khaled-explore/new-york.jpg"),
};

export const PROFILE_TABS = ["Trips", "Guides", "Journals"];
