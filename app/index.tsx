import { Redirect } from "expo-router";
import { useAuth } from "@/hooks/useAuth";

export default function Index() {
  return <Redirect href={useAuth().session ? "/home" : "/login"} />;
}
