import { useAuth } from "@clerk/expo";
import { useRouter } from "expo-router";
import { useEffect } from "react";
import Loading from "../components/Laoding";

const RootIndex = () => {
  const { isSignedIn, isLoaded } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoaded) return;
    if (isSignedIn) {
      router.replace("/(protected)/(tabs)");
      return;
    }
    git;
    router.replace("/(auth)/signInPage");
    return;
  }, [isSignedIn, isLoaded]);

  if (!isLoaded) return <Loading />;
  return null;
};

export default RootIndex;
