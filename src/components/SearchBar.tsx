import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Text, TouchableOpacity, View } from "react-native";

const SearchBar = () => {
  const router = useRouter();
  return (
    <TouchableOpacity
      className="mx-5 mb-6 flex-row items-center bg-white rounded-2xl px-4 py-3.5 gap-3"
      onPress={() => router.push("/search")}
      activeOpacity={0.8}
      style={{
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.04,
        shadowRadius: 8,
        elevation: 2,
      }}
    >
      <Ionicons name="search-outline" size={20} color={"#9ca3af"} />
      <Text className="text-gray-400 text-sm flex-1">
        Search properties, cities...
      </Text>
      {/* تحويل الأزرار الداخلي إلى View لتجنب تداخل الأحداث */}
      <View className="w-9 h-9 bg-blue-600 rounded-xl items-center justify-center">
        <Ionicons name="options-outline" size={18} color={"white"} />
      </View>
    </TouchableOpacity>
  );
};

export default SearchBar;
