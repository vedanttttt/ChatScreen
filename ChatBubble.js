import React, { useState } from "react";
import { View, Text, Pressable } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  runOnJS,
} from "react-native-reanimated";
import { Gesture, GestureDetector } from "react-native-gesture-handler";

export default function ChatBubble({ message, onReply, onUpdateMessage }) {
  const translateX = useSharedValue(0);
  const reactionBar = useSharedValue(0);

  const [reaction, setReaction] = useState(null);
  const [disliked, setDisliked] = useState(false);

  /* Swipe to Reply */
  const pan = Gesture.Pan()
    .onUpdate(e => {
      if (e.translationX > 0) {
        translateX.value = e.translationX;
      }
    })
    .onEnd(() => {
      if (translateX.value > 80) {
        runOnJS(onReply)(message);
      }
      translateX.value = withSpring(0);
    });

  /* Long Press Reaction */
  const longPress = Gesture.LongPress().onStart(() => {
    reactionBar.value = withTiming(1);
  });

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }));

  const reactionStyle = useAnimatedStyle(() => ({
    opacity: reactionBar.value,
    height: reactionBar.value ? 30 : 0,
  }));

  return (
    <GestureDetector gesture={Gesture.Simultaneous(pan, longPress)}>
      <Animated.View
        style={[
          {
            margin: 6,
            padding: 10,
            backgroundColor: "#DCF8C6",
            borderRadius: 8,
            alignSelf:
              message.sender === "user" ? "flex-end" : "flex-start",
          },
          animatedStyle,
        ]}
      >
        <Text>{message.text}</Text>

        {reaction && <Text>{reaction}</Text>}

        {/* Emoji Bar */}
        <Animated.View
          style={[
            { flexDirection: "row", marginTop: 5 },
            reactionStyle,
          ]}
        >
          {["🙏", "✨", "🌙"].map(e => (
            <Pressable
              key={e}
              onPress={() => {
                setReaction(e);
                reactionBar.value = withTiming(0);
              }}
            >
              <Text style={{ marginRight: 6 }}>{e}</Text>
            </Pressable>
          ))}
        </Animated.View>

        {/* AI Feedback */}
        {message.type === "ai" && (
          <View style={{ flexDirection: "row", marginTop: 5 }}>
            <Pressable onPress={() => onUpdateMessage(message.id, { feedbackType: "liked" })}>
              <Text>👍</Text>
            </Pressable>

            <Pressable onPress={() => setDisliked(!disliked)}>
              <Text style={{ marginLeft: 10 }}>👎</Text>
            </Pressable>
          </View>
        )}

        {disliked && (
          <View style={{ flexDirection: "row", marginTop: 5 }}>
            {["Inaccurate", "Too Vague", "Too Long"].map(f => (
              <Pressable
                key={f}
                onPress={() =>
                  onUpdateMessage(message.id, { feedbackReason: f })
                }
              >
                <Text style={{ marginRight: 8 }}>{f}</Text>
              </Pressable>
            ))}
          </View>
        )}
      </Animated.View>
    </GestureDetector>
  );
}
