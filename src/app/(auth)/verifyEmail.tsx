import CustomBotton from "@/src/components/CustomBtn";
import Logo from "@/src/components/CustomImg";
import CustomInput from "@/src/components/CustomInput";
import { codeFields, VerifySchema } from "@/src/types";
import { navigateAfterAuth } from "@/src/utils/utils";
import { useSignIn, useSignUp } from "@clerk/expo";
import { zodResolver } from "@hookform/resolvers/zod";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useForm } from "react-hook-form";
import { ScrollView, Text, View } from "react-native";

const VerifyEmail = () => {
  const { flow, email } = useLocalSearchParams<{
    flow: "sign-in" | "sign-up";
    email: string;
  }>();

  const { signUp, fetchStatus } = useSignUp();
  const { signIn, fetchStatus: SignStatus } = useSignIn();
  const router = useRouter();
  const { control, handleSubmit, setError } = useForm({
    resolver: zodResolver(VerifySchema),
  });

  const finalizeIfComplete = async (
    authObject: typeof signIn | typeof signUp,
    label: string,
  ) => {
    if (authObject.status !== "complete") {
      console.error(`${label} needs more security`);
      return;
    }
    await authObject.finalize({ navigate: navigateAfterAuth });
  };

  const onVerifycode = async (data: codeFields) => {
    const verify =
      flow === "sign-up"
        ? signUp.verifications.verifyEmailCode({ code: data.code })
        : flow === "sign-in"
          ? signIn.mfa.verifyEmailCode({ code: data.code })
          : null;

    if (!verify) {
      alert("I don't know where you came from");
      return;
    }
    try {
      const { error: errorVerfication } = await verify;
      if (errorVerfication) {
        switch (errorVerfication.code) {
          case "form_param_format_invalid":
            setError("code", {
              type: "custom",
              message: "Invalid code format",
            });
            break;
          case "form_param_too_weak":
            setError("code", {
              type: "custom",
              message: "Invalid code",
            });
            break;
          case "form_code_expired":
            setError("code", {
              type: "custom",
              message: "Code has expired",
            });
            break;
          default:
            setError("code", {
              type: "custom",
              message: errorVerfication.message || "Invalid code",
            });
            break;
        }
        return;
      }

      await finalizeIfComplete(flow === "sign-up" ? signUp : signIn, flow);
    } catch (e: any) {
      console.error(`Unexpected ${flow} error:`, e);
      setError("code", {
        type: "custom",
        message: e?.message || `${flow} failed. Please try again.`,
      });
    }
  };

  const isPending = fetchStatus === "fetching" || SignStatus === "fetching";

  return (
    <ScrollView
      contentContainerStyle={{ flexGrow: 1 }}
      keyboardShouldPersistTaps="handled"
    >
      <View className="flex-1 justify-center px-6 py-12">
        <Logo />
        <Text className="text-3xl font-bold text-gray-800 mb-2">
          Verify Your Email
        </Text>
        <Text className="text-sm text-gray-500 mb-8">
          We've sent a verification code to your email address:{" "}
          <Text className="font-bold tracking-wider underline">user</Text>. you
          came form {flow}
        </Text>
        <CustomInput
          control={control}
          name="code"
          keyboardType="number-pad"
          autoFocus
          maxLength={6}
          autoComplete="one-time-code"
          placeholder="Enter verification code (6 digits)"
        />
        <CustomBotton
          isPending={isPending}
          text="Verify"
          onPress={handleSubmit((data) => onVerifycode(data))}
        />
      </View>
    </ScrollView>
  );
};

export default VerifyEmail;
