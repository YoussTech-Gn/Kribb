import {
  ActivityIndicator,
  Pressable,
  PressableProps,
  StyleSheet,
  Text,
  View,
} from "react-native";

type CustomBottProps = {
  // Custom Fields
  isPending?: boolean;
  text: string;
} & PressableProps;
const CustomBotton = ({ text, isPending, ...props }: CustomBottProps) => {
  return (
    <View className="w-full">
      <Pressable style={styles.btn} {...props}>
        {isPending ? (
          <ActivityIndicator color={"white"} size={"small"} />
        ) : (
          <Text style={styles.text}>{text}</Text>
        )}
      </Pressable>
    </View>
  );
};
const styles = StyleSheet.create({
  btn: {
    backgroundColor: "#0043d3",
    // rounded-xl py-4 mt-4 w-full items-center disabled:bg-gray-300
    borderRadius: 12,
    paddingBlock: 12,
    marginTop: 10,
    width: "100%",
    alignItems: "center",
  },
  // text-white font-bold tracking-widest
  text: {
    color: "white",
    fontWeight: "bold",
    letterSpacing: 1,
  },
});
export default CustomBotton;