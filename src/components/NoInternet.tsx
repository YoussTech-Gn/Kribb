import { useNetInfoInstance } from "@react-native-community/netinfo";
import { Text, View } from "react-native";
import { useRealNetworkStatus } from "../hooks/useRealNetworkStatus";
import { Button } from "./ui/button";
// import { colors } from "../constants/colors";
const NoInternet = () => {
  const isOnline = useRealNetworkStatus();
  const { refresh } = useNetInfoInstance();
  if (isOnline === false) {
    return (
      <View
        style={{
          backgroundColor: "#000000",
          height: "100%",
          width: "100%",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Text style={{ color: "#fff", fontSize: 20, fontWeight: "bold" }}>
          No Internet Connection{" "}
          <Text className="text-red-500 bg-gray-600 px-3 py-3 rounded-lg">
            {isOnline?.toString()}
          </Text>
        </Text>
        <View>
          <Text style={{ color: "#fff", fontSize: 16 }}>
            Please connect to the internet and try again
          </Text>
        </View>
        <Button
          variant="destructive"
          size="lg"
          className="mt-3"
          onPress={refresh}
        >
          <Text className="text-white tracking-wide">Retry</Text>
        </Button>
      </View>
    );
  }
  return null;
};

export default NoInternet;
