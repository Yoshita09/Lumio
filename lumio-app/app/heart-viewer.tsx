import React from "react";
import { SafeAreaView } from "react-native";
import { WebView } from "react-native-webview";

export default function HeartViewer() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <WebView
        source={{
          uri: "https://sketchfab.com/models/2e6726aca3e64c56b8f8d7cceae17a28/embed?autospin=1&autostart=1&transparent=1",
        }}
        javaScriptEnabled
        allowsFullscreenVideo
      />
    </SafeAreaView>
  );
}