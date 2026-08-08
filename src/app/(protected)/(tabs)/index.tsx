import { actGetProperties } from "@/src/store/slices/properties/act/actGetProperties";
import { useAppDispatch, useAppSelector } from "@hooks/useStore";
import { useFocusEffect } from "expo-router";
import { useCallback } from "react";
import { Text, View } from "react-native";

const TabIndex = () => {
  const { recommendedProperties, featuredProperties } = useAppSelector(
    (state) => state.properties,
  );
  const dispatch = useAppDispatch();

  console.log("preto", featuredProperties);
  useFocusEffect(
    useCallback(() => {
      dispatch(actGetProperties());
    }, []),
  );

  return (
    <View>
      <Text>preto</Text>
    </View>
  );
};

export default TabIndex;
