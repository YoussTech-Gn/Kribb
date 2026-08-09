import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import {
  GestureResponderEvent,
  Image,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { PropertiesType } from "../types/properties";
import { formatPrice } from "../utils/utils";

// صورة افتراضية في حال عدم وجود صور من السيرفر
const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=600";

interface RecommendCardProps {
  property: PropertiesType;
  onUnsave?: () => void;
  showSave?: boolean;
  isSaved?: boolean;
  saveLoading?: boolean;
  onToggleSave?: () => void;
}

export default function RecommendCard({
  property,
  showSave = false,
  isSaved = false,
  saveLoading = false,
  onToggleSave,
}: RecommendCardProps) {
  const router = useRouter();

  // معالجة اللمس للزر الفرعي بأسلوب دفاعي لمنع تداخل الأحداث
  const handleSavePress = (e: GestureResponderEvent) => {
    e.stopPropagation(); // منع انتقال حدث الضغطة للكرت الأب
    if (onToggleSave && !saveLoading) {
      onToggleSave();
    }
  };

  const imageUrl = property?.images?.[0] || FALLBACK_IMAGE;

  return (
    <TouchableOpacity
      onPress={() => router.push(`/(protected)/properties/${property.id}`)}
      activeOpacity={0.9}
      className="flex-row bg-white rounded-2xl overflow-hidden"
      style={{
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 6,
        elevation: 2,
        opacity: property.is_sold ? 0.6 : 1,
      }}
    >
      {/* Image */}
      <Image
        source={{ uri: imageUrl }}
        className="w-28 h-28 bg-gray-100"
        resizeMode="cover"
      />

      {/* Info */}
      <View className="flex-1 p-3 justify-between">
        <View>
          <Text
            className="text-sm font-bold text-gray-800 mb-1"
            numberOfLines={1}
          >
            {property.title}
          </Text>
          <View className="flex-row items-center gap-1">
            <Ionicons name="location-outline" size={12} color="#6B7280" />
            <Text className="text-xs text-gray-500 flex-1" numberOfLines={1}>
              {property.city}
            </Text>
          </View>
        </View>

        <View className="flex-row items-center justify-between">
          <Text className="text-blue-600 font-bold text-sm">
            {formatPrice(property.price)}
          </Text>

          {property.is_sold && (
            <View className="bg-red-50 px-2 py-0.5 rounded-full">
              <Text className="text-red-500 text-[10px] font-semibold">
                Sold
              </Text>
            </View>
          )}

          <View className="flex-row gap-2.5">
            <View className="flex-row items-center gap-1">
              <Ionicons name="bed-outline" size={12} color="#6B7280" />
              <Text className="text-xs text-gray-500">
                {property.bedrooms} bd
              </Text>
            </View>
            <View className="flex-row items-center gap-1">
              <Ionicons name="expand-outline" size={12} color="#6B7280" />
              <Text className="text-xs text-gray-500">
                {property.area_sqft} ft²
              </Text>
            </View>
          </View>
        </View>
      </View>

      {/* Save Button - مفصول دفاعياً */}
      {showSave && (
        <TouchableOpacity
          onPress={handleSavePress}
          disabled={saveLoading}
          activeOpacity={0.9}
          className="w-10 items-center pt-3 pr-2"
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          accessibilityRole="button"
          accessibilityLabel={isSaved ? "Unsave property" : "Save property"}
          accessibilityState={{ selected: isSaved, disabled: saveLoading }}
        >
          <Ionicons
            name={isSaved ? "heart" : "heart-outline"}
            size={18}
            color={isSaved ? "#EF4444" : "#9CA3AF"}
          />
        </TouchableOpacity>
      )}
    </TouchableOpacity>
  );
}
