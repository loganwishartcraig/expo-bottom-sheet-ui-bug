import { useState } from "react";
import { Host, BottomSheet, Button, Text, VStack } from "@expo/ui/swift-ui";
import { View } from "react-native";

export default function BasicBottomSheetExample() {
  const [isPresented, setIsPresented] = useState(false);

  return (
    <View style={{ flex: 1, borderWidth: 5, borderColor: "red" }}>
      <Host style={{ flex: 1 }}>
        <VStack>
          <Button label="Open Sheet" onPress={() => setIsPresented(true)} />
          <BottomSheet
            fitToContents
            isPresented={isPresented}
            onIsPresentedChange={setIsPresented}
          >
            <Text>Hello, world!</Text>
          </BottomSheet>
        </VStack>
      </Host>
    </View>
  );
}
