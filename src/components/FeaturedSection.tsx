import { ActivityIndicator, FlatList, Text, View } from "react-native";
import { PropertiesType } from "../types/properties";
import FeaturedCard from "./FeaturedCard";
// import FeaturedCard from "./FeaturedCard";

interface Props {
  featuredProperties: PropertiesType[];
  loading: "succeeded" | "pending" | "failed" | "idle";
}

const FeaturedSection = ({ featuredProperties, loading }: Props) => {
  return (
    <View className="mb-6">
      <Text className="text-gray-900 text-lg font-bold px-5 mb-4">
        Featured
      </Text>
      {loading === "pending" ? (
        <ActivityIndicator size={"small"} color={"#2563eb"} className="py-10" />
      ) : (
        <FlatList
          data={featuredProperties}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <FeaturedCard property={item} />}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 20 }}
          initialNumToRender={5}
          maxToRenderPerBatch={10}
          windowSize={5}
          removeClippedSubviews={true}
        />
      )}
    </View>
  );
};

export default FeaturedSection;
