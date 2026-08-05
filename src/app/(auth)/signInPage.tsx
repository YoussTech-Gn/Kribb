import CustomBotton from "@/src/components/CustomBtn";
import Logo from "@/src/components/CustomImg";
import CustomInput from "@/src/components/CustomInput";
import { SignInFileds, signInSchema } from "@/src/types";
import { errorSignInHandler, navigateAfterAuth } from "@/src/utils/utils";
import { useAuth, useSignIn } from "@clerk/expo";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, Redirect, useRouter } from "expo-router";
import { useForm } from "react-hook-form";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const SignInPage = () => {
  // Clerk hooks
  const { isSignedIn, isLoaded } = useAuth();
  const { signIn, fetchStatus } = useSignIn();
  const router = useRouter();
  // Form hooks
  const { control, handleSubmit, setError } = useForm<SignInFileds>({
    resolver: zodResolver(signInSchema),
  });

  if (isSignedIn) return <Redirect href={"/(protected)/(tabs)"} />;

  // Sign in press handler
  const onSignInPress = async (data: SignInFileds) => {
    if (isSignedIn) return;
    console.info("Sign in button pressed");

    try {
      const { error: errorSignIn } = await signIn.password({
        password: data.password,
        emailAddress: data.email,
      });
      if (errorSignIn) {
        errorSignInHandler(errorSignIn, setError);
        return;
      }
      switch (signIn.status) {
        case "complete":
          await signIn.finalize({
            navigate: navigateAfterAuth,
          });
          break;

        case "needs_second_factor":
          await signIn.mfa.sendPhoneCode();
          router.push({
            pathname: "/verifyEmail",
            params: {
              email: data.email,
              flow: "sign-in",
            },
          });
          break;

        case "needs_client_trust": {
          const emailCodeFactor = signIn.supportedSecondFactors?.find(
            (factor) => factor.strategy === "email_code",
          );
          if (!emailCodeFactor) {
            console.warn(
              "no email_code factor available for needs_client_trust",
            );
            break;
          }
          const { error: mfaError } = await signIn.mfa.sendEmailCode();
          if (mfaError) {
            if (mfaError.code === "factor_not_found") {
              setError("email", {
                type: "custom",
                message: "this email not found try sign up",
              });
            } else if (mfaError.code === "rate_limit_exceeded") {
              setError("email", {
                type: "custom",
                message: "too many attempts please try again later",
              });
            } else {
              setError("email", { type: "custom", message: mfaError.message });
            }
            break;
          }
          router.push({
            pathname: "/verifyEmail",
            params: {
              email: data.email,
              flow: "sign-in",
            },
          });
          break;
        }

        case "needs_first_factor":
          console.warn("needs_first_factor");
          break;

        default:
          console.error("unknown sign in status", signIn.status);
          break;
      }
    } catch (err: any) {
      console.error("Unexpected sign-in error:", err);
      setError("email", {
        type: "custom",
        message: err?.message || "Sign in failed. Please try again.",
      });
    }
  };

  const isPending = fetchStatus === "fetching";

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      className="flex-1"
    >
      <ScrollView
        contentContainerStyle={{
          flexGrow: 1,
        }}
        keyboardShouldPersistTaps="handled"
      >
        <View className="flex-1 justify-center px-6 py-12">
          <Logo />
          <Text className="text-3xl font-bold text-gray-800 mb-2">
            Hey, Welcome back
          </Text>
          <Text className="text-sm text-gray-500 mb-8">
            Please enter your credentials to access your account.
          </Text>

          <CustomInput<SignInFileds>
            name="email"
            control={control}
            placeholder="Enter your email"
            autoCapitalize="none"
            keyboardType="email-address"
            maxLength={80}
            autoFocus
          />
          <CustomInput
            control={control}
            name="password"
            placeholder="Enter your password"
            secureTextEntry
            autoCapitalize="none"
            maxLength={100}
          />

          <CustomBotton
            isPending={isPending}
            text="Sign In"
            onPress={handleSubmit((data) => onSignInPress(data))}
          />
          <View className="flex-row justify-center mt-4">
            <Text className="text-gray-500">Don't have an account? </Text>
            <TouchableOpacity>
              <Link href="/(auth)/singUpPage" asChild>
                <Text className="text-[#0043d3] font-bold tracking-widest">
                  Sign Up
                </Text>
              </Link>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default SignInPage;
