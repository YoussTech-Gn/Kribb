import { useAuth } from "@clerk/expo";
import { Redirect } from "expo-router";

const RootIndex = () => {
  const { isSignedIn, isLoaded } = useAuth();
  if (isLoaded) return null;
  if (isSignedIn) {
    // return <Redirect href={""} />;
    console.info("his signIn is complete");
  }
  return <Redirect href={"/(auth)/signInPage"} />;
};

export default RootIndex;
