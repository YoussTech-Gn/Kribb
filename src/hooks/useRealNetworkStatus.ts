import { useNetInfo } from "@react-native-community/netinfo";
import { useEffect, useState } from "react";

export const useRealNetworkStatus = () => {
  const netInfo = useNetInfo();
  const [hasRealInternet, setHasRealInternet] = useState<boolean | null>(null);

  useEffect(() => {
    // If the emulator doesn't even see the local bridge, internet is definitely down
    if (netInfo.isConnected === false) {
      setHasRealInternet(false);
      return;
    }

    const verifyInternet = async () => {
      try {
        // Fetch a tiny, fast endpoint that returns status 204 (No Content)
        const response = await fetch("https://gstatic.com", {
          method: "HEAD",
          cache: "no-store",
        });
        setHasRealInternet(response.status === 204);
      } catch {
        setHasRealInternet(false); // Ping failed = No actual internet
      }
    };

    if (netInfo.isConnected) {
      verifyInternet();
    }
  }, [netInfo.isConnected]);

  return hasRealInternet;
};
