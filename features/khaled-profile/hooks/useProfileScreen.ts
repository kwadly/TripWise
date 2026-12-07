import { useState } from "react";
import { pickImage } from "@/lib/pickImage";
import { Alert, Platform } from "react-native";
import { confirm, notify } from "@/components/ui/notify";
import { errorMessage } from "@/lib/errors";
import { signOut } from "@/services/authService";
import { uploadAvatar } from "@/services/profileService";
import { useProfile } from "@/hooks/useAuth";
import { refresh } from "@/hooks/useRefreshStore";
import { useTrips } from "@/hooks/useTrips";
import { useGuides } from "@/features/mohammed-guide/hooks/useGuides";

export const PROFILE_TABS = ["Trips", "Guides", "Saved"] as const;
export type ProfileTab = (typeof PROFILE_TABS)[number];

export function useProfileScreen() {
  const profile = useProfile();
  const trips = useTrips();
  const guides = useGuides(profile.data?.id);
  const [tab, setTab] = useState<ProfileTab>("Trips");
  const [uploading, setUploading] = useState(false);

  async function updateAvatar(source: "camera" | "library") {
    try {
      const asset = await pickImage(source);
      if (!asset?.base64) return;
      setUploading(true);
      await uploadAvatar(asset.base64, asset.mimeType ?? "image/jpeg");
      refresh("profile");
    } catch (e) {
      notify("Couldn't update photo", errorMessage(e));
    } finally {
      setUploading(false);
    }
  }

  const changeAvatar = () => {
    if (Platform.OS === "web") return updateAvatar("library");
    Alert.alert("Profile photo", undefined, [
      { text: "Take photo", onPress: () => updateAvatar("camera") },
      { text: "Choose from library", onPress: () => updateAvatar("library") },
      { text: "Cancel", style: "cancel" },
    ]);
  };

  const logOut = async () => {
    if (await confirm("Log out?", "You can log back in anytime.", "Log out")) {
      signOut().catch((e) => notify("Couldn't log out", errorMessage(e)));
    }
  };

  return { profile, trips, guides, tab, setTab, changeAvatar, uploading, logOut };
}
