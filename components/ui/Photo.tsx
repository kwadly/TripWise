import { Ionicons } from "@expo/vector-icons";
import { useEffect, useState } from "react";
import { Image, View, type ImageSourcePropType, type ImageStyle, type StyleProp } from "react-native";

type Props = { uri?: string | null; source?: ImageSourcePropType; style: StyleProp<ImageStyle>; icon?: keyof typeof Ionicons.glyphMap };

export default function Photo({ uri, source, style, icon = "image-outline" }: Props) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [uri]);

  if ((!uri && !source) || failed)
    return (
      <View style={style as object} className="items-center justify-center bg-pin/40">
        <Ionicons name={icon} size={22} color="#2f3a28" />
      </View>
    );
  return <Image source={source ?? { uri: uri! }} style={style} resizeMode="cover" onError={() => setFailed(true)} />;
}
