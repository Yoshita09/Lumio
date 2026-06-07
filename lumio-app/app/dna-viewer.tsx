import React from "react";
import { SafeAreaView } from "react-native";
import { WebView } from "react-native-webview";

export default function DNAViewer() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <WebView
        source={{
          uri: "https://sketchfab.com/models/212e5422645f4432a61dc2f3aac3c8c8/embed?autospin=1&preload=1&transparent=1",
        }}
      />
    </SafeAreaView>
  );
}