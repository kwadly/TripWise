import type { ImagePickerAsset } from "expo-image-picker";
import { useFetch } from "@/hooks/useFetch";
import type { Guide, GuideWithPlaces } from "@/lib/types";

export const useGuides = (authorId?: string) => useFetch(async () => [] as Guide[], [authorId]);

export const useGuide = (id: string | undefined) =>
  useFetch(async (): Promise<GuideWithPlaces> => {
    throw new Error(`Guides aren't connected yet (${id})`);
  }, [id]);

export function usePublishGuide(tripId: string) {
  async function publish(title: string, description: string): Promise<string> {
    throw new Error(`Publishing guides isn't connected yet (${tripId}, ${title}, ${description.length})`);
  }

  return { publish, publishing: false, photo: null as ImagePickerAsset | null, choosePhoto: async () => {} };
}

export async function removeGuide(id: string) {
  return !id;
}
