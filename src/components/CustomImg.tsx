import { Image } from "react-native";

export const Logo = () => {
  return (
    <Image
      source={require("@/assets/images/kribb.png")}
      className="w-32 h-16 mb-8"
    />
  );
};

export default Logo;
