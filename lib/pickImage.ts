import * as ImagePicker from "expo-image-picker";

export async function pickImage(source: "camera" | "library", aspect: [number, number] = [1, 1]) {
  const permission =
    source === "camera" ? await ImagePicker.requestCameraPermissionsAsync() : await ImagePicker.requestMediaLibraryPermissionsAsync();
  if (!permission.granted) throw new Error(`${source === "camera" ? "Camera" : "Photo library"} permission was denied.`);
  const options: ImagePicker.ImagePickerOptions = { mediaTypes: ["images"], allowsEditing: true, aspect, quality: 0.6, base64: true };
  const result = source === "camera" ? await ImagePicker.launchCameraAsync(options) : await ImagePicker.launchImageLibraryAsync(options);
  return result.canceled ? null : result.assets[0];
}
