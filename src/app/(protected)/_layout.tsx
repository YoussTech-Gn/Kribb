import { userSync } from "@/src/hooks/useUserSync";
import { useAuth } from "@clerk/expo";
import { Redirect, Slot } from "expo-router";

const ProtectedLayout = () => {
  const { isSignedIn } = useAuth();

  userSync();

  // If there's no user, redirect them to the login page.
  if (!isSignedIn) {
    return <Redirect href="/(auth)/signInPage" />;
  }

  // Otherwise, show the nested layouts (tabs)
  return <Slot />;
};

export default ProtectedLayout;
