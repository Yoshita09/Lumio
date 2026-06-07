import React from "react";
import { SafeAreaView } from "react-native";
import { WebView } from "react-native-webview";

export default function SolarViewer() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <WebView
        source={{
          uri: "https://sketchfab.com/models/fad1f8a62d3848d0be664339e6f3b1a2/embed?autospin=1&preload=1",
        }}
      />
    </SafeAreaView>
  );
}