import { GluestackUIProvider } from "@/components/ui/gluestack-ui-provider";
import "@/global.css";
import { ClerkProvider } from "@clerk/expo";
import { tokenCache } from "@clerk/expo/token-cache";
import { Slot } from "expo-router";
import { userSync } from "../hooks/useUserSync";

const key = process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY;
if (!key) {
  throw new Error("You didn't Provide a Clerk key");
}

export default function RootLayout() {
  return (
    <ClerkProvider tokenCache={tokenCache} publishableKey={key as string}>
      <GluestackUIProvider mode="dark">
        <Slot />
      </GluestackUIProvider>
    </ClerkProvider>
  );
}
