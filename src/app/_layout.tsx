import { GluestackUIProvider } from "@/components/ui/gluestack-ui-provider";
import "@/global.css";
import { store } from "@/src/store/store";
import { ClerkProvider } from "@clerk/expo";
import { tokenCache } from "@clerk/expo/token-cache";
import { Slot } from "expo-router";
import { Provider } from "react-redux";

const key = process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY;
if (!key) {
  throw new Error("You didn't Provide a Clerk key");
}

export default function RootLayout() {
  return (
    <ClerkProvider tokenCache={tokenCache} publishableKey={key as string}>
      <GluestackUIProvider mode="dark">
        <Provider store={store}>
          <Slot />
        </Provider>
      </GluestackUIProvider>
    </ClerkProvider>
  );
}
