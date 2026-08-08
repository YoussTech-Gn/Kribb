import { useAuth } from "@clerk/expo";
import { useNetInfoInstance } from "@react-native-community/netinfo";
import { useRouter } from "expo-router";
import { useEffect } from "react";
import Loading from "../components/Laoding";
import NoInternet from "../components/NoInternet";
import { useRealNetworkStatus } from "../hooks/useRealNetworkStatus";

const RootIndex = () => {
  const isOnline = useRealNetworkStatus();
  const { isSignedIn, isLoaded } = useAuth();
  const { netInfo } = useNetInfoInstance();
  const router = useRouter();

  useEffect(() => {
    // console.log("NetInfo : > ", netInfo);
    if (!netInfo.details) return;
    if (!isLoaded) return;
    if (isSignedIn) {
      router.replace("/(protected)/(tabs)");
      return;
    }
    router.replace("/(auth)/signInPage");
    return;
  }, [isSignedIn, isLoaded]);

  if (isOnline === false) return <NoInternet />;
  if (!isLoaded) return <Loading />;
  return null;
};

export default RootIndex;
