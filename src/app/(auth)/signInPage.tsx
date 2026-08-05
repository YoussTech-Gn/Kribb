import CustomBotton from "@/src/components/CustomBtn";
import Logo from "@/src/components/CustomImg";
import CustomInput from "@/src/components/CustomInput";
import { SignInFileds, signInSchema } from "@/src/types";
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

  if (isSignedIn) return <Redirect href={"/"} />;

  // Form hooks

  // Signin Press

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
            // onPress={handleSubmit((data) => onSignInPress(data))}
          />
          <View className="flex-row justify-center mt-4">
            <Text className="text-gray-500">Don't have an account? </Text>
            <TouchableOpacity>
              <Link href="/(auth)/singUpPage">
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
