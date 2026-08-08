import { useUser } from "@clerk/expo";
import { Image, Text, View } from "react-native";

const HomeHeader = () => {
  const { user } = useUser();
  return (
    <View className="flex-row justify-between items-center px-5 pt-4 pb-5">
      <Image
        source={require("@/assets/images/kribb.png")}
        style={{ width: 90, height: 38 }}
        resizeMode="contain"
      />
      <View className="items-end">
        <Text className="text-gray-500 text-xs">Good Morning 👋</Text>
        <Text className="text-gray-900 text-base font-bold">
          {user?.firstName || "Friend"}
        </Text>
      </View>
    </View>
  );
};

export default HomeHeader;
