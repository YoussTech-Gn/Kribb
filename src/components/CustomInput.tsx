import { Ionicons } from "@expo/vector-icons";
import { Control, Controller, FieldValues, Path } from "react-hook-form";
import {
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  View,
} from "react-native";

type CustomProps<T extends FieldValues> = {
  // custom fields
  control: Control<T>;
  name: Path<T>;
  error?: string;
} & TextInputProps;

const CustomInput = <T extends FieldValues>({
  error,
  name,
  control,
  ...props
}: CustomProps<T>) => {
  return (
    <View className="mt-3">
      <Controller
        name={name}
        control={control}
        render={({
          field: { onBlur, onChange, value },
          fieldState: { error, isTouched },
        }) => (
          <View className="gap-1">
            <TextInput
              {...props}
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              style={styles.input}
            />
            {error && isTouched && (
              <View className="flex-row items-center gap-1">
                <Ionicons name="alert-circle" color={"red"} size={13} />
                <Text className="text-red-300 font-bold mb-1">
                  {error?.message}
                </Text>
              </View>
            )}
          </View>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  input: {
    borderWidth: 1,
    borderColor: "#D1D5DB",
    padding: 13,
    borderRadius: 8,
    letterSpacing: 0.8,
    // marginBottom: 8,
  },
});

export default CustomInput;
