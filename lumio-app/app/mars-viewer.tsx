import React from "react";
import { SafeAreaView } from "react-native";
import { WebView } from "react-native-webview";

export default function MarsViewer() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <WebView
        source={{
          uri: "https://sketchfab.com/models/fc11b1c7457b4d07ad7a0825911e2847/embed?autospin=1&preload=1",
        }}
      />
    </SafeAreaView>
  );
}