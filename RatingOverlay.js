import React, { useState } from "react";
import { View, Text, Pressable } from "react-native";

export default function RatingOverlay({ onDone }) {
  const [rating, setRating] = useState(0);

  return (
    <View
      style={{
        position: "absolute",
        top: 0,
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: "rgba(0,0,0,0.6)",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text style={{ color: "#fff", marginBottom: 10 }}>
        Rate your session
      </Text>

      <View style={{ flexDirection: "row" }}>
        {[1, 2, 3, 4, 5].map(n => (
          <Pressable key={n} onPress={() => setRating(n)}>
            <Text style={{ fontSize: 24, margin: 4 }}>
              {n <= rating ? "⭐" : "☆"}
            </Text>
          </Pressable>
        ))}
      </View>

      <Text style={{ color: "#fff", marginVertical: 10 }}>
        Thank You 🌙
      </Text>

      <Pressable onPress={onDone}>
        <Text style={{ color: "#FFD700" }}>Submit</Text>
      </Pressable>
    </View>
  );
}
