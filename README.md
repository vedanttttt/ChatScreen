📱 Chat Interaction Demo — Reanimated 3 & Gestures (Expo)

This is a minimal Expo React Native app demonstrating smooth chat bubble interactions using Reanimated 3 and gesture handling.
The project is intentionally small and focused to clearly showcase animation and gesture logic.

📹 Demo — Screen Recording

👉 Screen Recording:
https://drive.google.com/file/d/1xkcW6sGAGbpCd-f8rq2xEM8sdemM2Fax/view?usp=drive_link

🚀 Steps to Run the App
Prerequisites

Node.js (>= 16)

npm or yarn

Expo CLI

npm install -g expo-cli

Install & Start
git clone https://github.com/vedanttttt/ChatScreen.git
cd ChatScreen
npm install
expo start


You can then:

Run on an Android emulator

Run on an iOS simulator

Scan the QR code using the Expo Go app

📂 Project Structure

The app is intentionally kept minimal, using only a few files:

App.js            → App entry point
ChatScreen.js     → Main chat screen layout
ChatBubble.js     → Individual chat bubble with gestures
RatingOverlay.js  → Animated overlay shown on interaction
mockData.js       → Static chat data

🧠 Implementation Details
🌀 How Reanimated 3 Was Used

Reanimated 3 is used for all animations to ensure smooth, native-driven performance.

Key APIs used:

useSharedValue to store animated values

useAnimatedStyle to connect shared values to styles

withSpring and withTiming for natural animations

Animations run on the UI thread, providing fluid interactions without blocking the JS thread.

Used for:

Chat bubble movement

Overlay visibility and transitions

✋ Gesture Handling Approach

Gestures are implemented using react-native-gesture-handler

Each chat bubble supports pan gestures via:

Gesture.Pan()

GestureDetector

Gesture updates directly modify Reanimated shared values, enabling:

Real-time feedback

Smooth motion

Seamless gesture-to-animation integration

🗂️ State Management Choice

No external state management library (Redux / Zustand) is used.

UI state is handled locally within components

Animated state is managed using Reanimated shared values

Chat messages are provided via static data in mockData.js

This keeps the demo simple and focused.
