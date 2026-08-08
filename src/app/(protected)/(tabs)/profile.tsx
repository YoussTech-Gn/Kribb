import { useAppDispatch, useAppSelector } from "@/src/hooks/useStore";
import { actGetProperties } from "@/src/store/slices/properties/act/actGetProperties";
import { useFocusEffect } from "expo-router";
import { useCallback } from "react";
import { Text, View } from "react-native";

const ProfilePage = () => {
  const { recommendedProperties, error, loading } = useAppSelector(
    (state) => state.properties,
  );
  const dispatch = useAppDispatch();
  console.log({
    Error: error,
    Loading: loading,
    Properties: recommendedProperties.length,
  });
  useFocusEffect(
    useCallback(() => {
      dispatch(actGetProperties());
    }, [dispatch]),
  );

  return (
    <View className="flex-1 justify-center items-center">
      <Text>ProfilePage</Text>
    </View>
  );
};

export default ProfilePage;
