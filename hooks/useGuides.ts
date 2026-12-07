import type { ImagePickerAsset } from "expo-image-picker";
import { useState } from "react";
import { confirm, notify } from "@/components/ui/notify";
import { errorMessage } from "@/lib/errors";
import { pickImage } from "@/lib/pickImage";
import { useFetch } from "@/hooks/useFetch";
import { refresh } from "@/hooks/useRefreshStore";
import { deleteGuide, getGuide, listGuides, publishGuide } from "@/services/guideService";

export const useGuides = (authorId?: string) =>
  useFetch(() => listGuides(authorId), [authorId], { refreshOn: ["guides", "profile"] });

export const useGuide = (id: string | undefined) =>
  useFetch(() => getGuide(id!), [id], { enabled: !!id, refreshOn: ["guides", "profile"] });

export function usePublishGuide(tripId: string) {
  const [publishing, setPublishing] = useState(false);
  const [photo, setPhoto] = useState<ImagePickerAsset | null>(null);

  async function choosePhoto() {
    try {
      const asset = await pickImage("library", [16, 9]);
      if (asset?.base64) setPhoto(asset);
    } catch (e) {
      notify("Couldn't open your photos", errorMessage(e));
    }
  }

  async function publish(title: string, description: string) {
    if (!photo?.base64) throw new Error("Add a photo from your trip");
    try {
      setPublishing(true);
      const id = await publishGuide(tripId, title, description, {
        base64: photo.base64,
        mimeType: photo.mimeType,
      });
      refresh("guides");
      return id;
    } finally {
      setPublishing(false);
    }
  }

  return { publish, publishing, photo, choosePhoto };
}

export async function removeGuide(id: string) {
  if (!(await confirm("Delete this guide?", "Other travelers won't see it anymore."))) return false;
  try {
    await deleteGuide(id);
    refresh("guides");
    return true;
  } catch (e) {
    notify("Couldn't delete guide", errorMessage(e));
    return false;
  }
}