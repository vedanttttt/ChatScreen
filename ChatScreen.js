import React, { useState } from "react";
import {
  View,
  FlatList,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  LayoutAnimation,
  UIManager,
  Platform,
} from "react-native";
import { initialMessages } from "./mockData";
import ChatBubble from "./ChatBubble";
import RatingOverlay from "./RatingOverlay";

if (Platform.OS === "android") {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

export default function ChatScreen() {
  const [messages, setMessages] = useState(initialMessages);
  const [input, setInput] = useState("");
  const [replyingTo, setReplyingTo] = useState(null);
  const [showRating, setShowRating] = useState(false);

  function sendMessage() {
    if (!input.trim()) return;

    const newMessage = {
      id: Date.now().toString(),
      sender: "user",
      text: input,
      type: "text",
      replyTo: replyingTo?.id,
    };

    setMessages(prev => [...prev, newMessage]);
    setInput("");
    setReplyingTo(null);
  }

  function endChat() {
    LayoutAnimation.easeInEaseOut();
    setShowRating(true);
  }

  function onRatingDone() {
    Alert.alert("Thank You", "Your rating has been captured");
    setShowRating(false);
  }

  return (
    <View style={{ flex: 1,paddingVertical:40 }}>
      {/* Header */}
      <View
        style={{
          padding: 12,
          backgroundColor: "#222",
          flexDirection: "row",
          justifyContent: "space-between",
        }}
      >
        <Text style={{ color: "#fff" }}>Astrology Chat</Text>
        <TouchableOpacity onPress={endChat}>
          <Text style={{ color: "#FFD700" }}>End Chat</Text>
        </TouchableOpacity>
      </View>

      {/* Messages */}
      <FlatList
        data={messages}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <ChatBubble
            message={item}
            onReply={setReplyingTo}
            onUpdateMessage={(id, patch) => {
              setMessages(prev =>
                prev.map(m => (m.id === id ? { ...m, ...patch } : m))
              );
            }}
          />
        )}
      />

      {/* Reply Preview */}
      {replyingTo && (
        <View style={{ padding: 8, backgroundColor: "#eee" }}>
          <Text>Replying to: {replyingTo.text}</Text>
          <Text onPress={() => setReplyingTo(null)}>Cancel</Text>
        </View>
      )}

      {/* Input */}
      <View style={{ flexDirection: "row", padding: 10 }}>
        <TextInput
          value={input}
          onChangeText={setInput}
          placeholder="Type message..."
          style={{
            flex: 1,
            borderWidth: 1,
            padding: 8,
            marginRight: 8,
          }}
        />
        <TouchableOpacity onPress={sendMessage}>
          <Text style={{ color: "blue" }}>Send</Text>
        </TouchableOpacity>
      </View>

      {showRating && <RatingOverlay onDone={onRatingDone} />}
    </View>
  );
}
