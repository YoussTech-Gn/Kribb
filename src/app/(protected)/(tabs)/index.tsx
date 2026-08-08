import FeaturedSection from "@/src/components/FeaturedSection";
import HomeHeader from "@/src/components/HomeHeader";
import RecommendCard from "@/src/components/RecommendedCard";
import SearchBar from "@/src/components/SearchBar";
import { actGetProperties } from "@/src/store/slices/properties/act/actGetProperties";
import { useUser } from "@clerk/expo";
import { useAppDispatch, useAppSelector } from "@hooks/useStore";
import { useFocusEffect } from "expo-router";
import { useCallback } from "react";
import {
  ActivityIndicator,
  FlatList,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";
// import { SearchBar } from "react-native-screens";

const TabIndex = () => {
  const { user } = useUser();
  const { recommendedProperties, featuredProperties, loading, error } =
    useAppSelector((state) => state.properties);
  const dispatch = useAppDispatch();

  // console.table(featuredProperties);
  useFocusEffect(
    useCallback(() => {
      dispatch(actGetProperties());
    }, []),
  );

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <FlatList
        data={recommendedProperties}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 100 }}
        ListHeaderComponent={
          <View>
            {/* Header */}
            <HomeHeader />

            {/* Search bar */}
            <SearchBar />
            {/* For You Section */}

            {/* Featured Properties */}
            <FeaturedSection
              featuredProperties={featuredProperties}
              loading={loading}
            />
            {/* Recommended Header*/}
            <Text className="text-gray-900 text-lg font-bold px-5 mb-4">
              Recommended
            </Text>
          </View>
        }
        renderItem={({ item }) => {
          return (
            <View className="px-5 mb-4">
              <RecommendCard property={item} />
            </View>
          );
        }}
        ListEmptyComponent={
          loading === "pending" ? (
            <ActivityIndicator
              size={"small"}
              color={"#2563eb"}
              className="py-10"
            />
          ) : error ? (
            <View className="items-center py-10">
              <Text className="text-gray-400 mb-2">{error}</Text>
              <TouchableOpacity
                onPress={() => dispatch(actGetProperties())}
                className="px-4 py-2 bg-blue-600 rounded-xl"
              >
                <Text className="text-white">Retry</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <View className="items-center py-10">
              <Text className="text-gray-400">
                No recommended properties found
              </Text>
            </View>
          )
        }
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
};

export default TabIndex;
