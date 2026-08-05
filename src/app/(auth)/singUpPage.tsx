import CustomBotton from "@/src/components/CustomBtn";
import Logo from "@/src/components/CustomImg";
import CustomInput from "@/src/components/CustomInput";
import { signUpFileds, signUpSchema } from "@/src/types";
import { errorSignUPHandler } from "@/src/utils/utils";
import { useAuth, useSignUp } from "@clerk/expo";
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

const signUpPage = () => {
  // don't forgot the rules of hooks
  const { fetchStatus, signUp } = useSignUp();
  const { isSignedIn } = useAuth();
  const router = useRouter();
  const { control, handleSubmit, setError } = useForm({
    resolver: zodResolver(signUpSchema),
  });

  if (isSignedIn) {
    return <Redirect href={"/(protected)/(tabs)"} />;
  }

  // on sign up press handler
  const onSignUpPress = async (data: signUpFileds) => {
    if (isSignedIn) return;
    console.info("Sign up button pressed");
    try {
      const { error } = await signUp.create({
        emailAddress: data.email,
        password: data.password,
        firstName: data.firstName,
        lastName: data.lastName,
      });
      if (error) {
        errorSignUPHandler(error, setError);
        return;
      }
      const { error: errorSendEmailCode } =
        await signUp.verifications.sendEmailCode();
      if (errorSendEmailCode) {
        switch (errorSendEmailCode?.code) {
          case "factor_not_found":
            setError("email", {
              type: "custom",
              message: "this email not found try sign up",
            });
            break;
          case "rate_limit_exceeded":
            setError("email", {
              type: "custom",
              message: "too many attempts please try again later",
            });
            break;
          default:
            setError("email", {
              type: "custom",
              message:
                errorSendEmailCode?.message ??
                "Failed to send verification code",
            });
            break;
        }
        return;
      }
      router.push({
        pathname: "/verifyEmail",
        params: {
          email: data.email,
          flow: "sign-up",
        },
      });
    } catch (e: any) {
      console.error("Unexpected sign-up error:", e);
      setError("email", {
        type: "custom",
        message: e?.message || "Sign up failed. Please try again.",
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
            Hey, Welcome to <Text className="text-[#0043d3]">Tester</Text>
          </Text>
          <Text className="text-sm text-gray-500 mb-8">
            Please fill in the details below to create your account and start
            your journey with us.
          </Text>
          <View className="flex-row gap-3">
            <View className="flex-1">
              <CustomInput<signUpFileds>
                control={control}
                name="firstName"
                placeholder="First Name"
                autoCapitalize="words"
                maxLength={30}
              />
            </View>
            <View className="flex-1">
              <CustomInput
                name="lastName"
                control={control}
                placeholder="Last Name"
                autoCapitalize="words"
                maxLength={30}
              />
            </View>
          </View>
          {/* input (email / password) */}
          <CustomInput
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
            text="Sign Up"
            onPress={handleSubmit((data) => onSignUpPress(data))}
          />
          <View className="flex-row justify-center mt-4">
            <Text className="text-gray-500">Already have an account? </Text>
            <TouchableOpacity>
              <Link href="/(auth)/signInPage" asChild>
                <Text className="text-[#0043d3] font-bold tracking-widest">
                  Sign In
                </Text>
              </Link>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default signUpPage;
