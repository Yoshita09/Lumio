import React from "react";
import { SafeAreaView } from "react-native";
import { WebView } from "react-native-webview";

export default function BrainViewer() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <WebView
        source={{
          uri: "https://sketchfab.com/models/28c8971e11334e8b97a2a0d6235992e8/embed?autospin=1&preload=1&transparent=1",
        }}
      />
    </SafeAreaView>
  );
}