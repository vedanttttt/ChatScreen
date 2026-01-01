import React from "react";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import ChatScreen from "./ChatScreen";

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <ChatScreen />
    </GestureHandlerRootView>
  );
}
