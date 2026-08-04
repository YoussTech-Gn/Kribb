import { Button, ButtonText } from "@/components/ui/button";
import {
  Toast,
  ToastDescription,
  ToastTitle,
  useToast,
} from "@/components/ui/toast";
import { useState } from "react";
import { Pressable, Text } from "react-native";
// import { VStack } from "@/components/ui/vstack";

function index() {
  const toast = useToast();
  const [toastId, setToastId] = useState(0);
  const handleToast = () => {
    if (!toast.isActive(`${toastId}`)) {
      showNewToast();
    }
  };
  const showNewToast = () => {
    const newId = Math.random();
    setToastId(newId);
    toast.show({
      id: `${newId}`,
      placement: "top",
      duration: 3000,
      render: ({ id }) => {
        const uniqueToastId = "toast-" + id;
        return (
          <Toast
            action="error"
            variant="outline"
            nativeID={uniqueToastId}
            className="p-4 gap-6 border-destructive w-full shadow-hard-5 max-w-[110.75] flex-row justify-between"
          >
            <ToastTitle className="font-semibold text-destructive">
              Error!
            </ToastTitle>
            <ToastDescription size="sm">Something went wrong.</ToastDescription>

            <Button variant="link" size="sm" className="px-3.5 self-center">
              <ButtonText>Retry</ButtonText>
            </Button>
            <Pressable onPress={() => toast.close(id)}>
              <Text className="text-destructive">Close</Text>
            </Pressable>
          </Toast>
        );
      },
    });
  };
  return (
    <Button onPress={handleToast}>
      <ButtonText>Press Me</ButtonText>
    </Button>
  );
}

export default index;
