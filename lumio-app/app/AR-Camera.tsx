import React, { useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
} from "react-native";

import {
  CameraView,
  useCameraPermissions,
} from "expo-camera";

export default function CameraScanner() {
  const [permission, requestPermission] =
    useCameraPermissions();

  useEffect(() => {
    if (!permission?.granted) {
      requestPermission();
    }
  }, []);

  if (!permission) {
    return (
      <View style={styles.black}>
        <Text style={styles.text}>
          Loading Camera...
        </Text>
      </View>
    );
  }

  if (!permission.granted) {
    return (
      <View style={styles.black}>
        <Text style={styles.text}>
          Waiting for Camera Permission...
        </Text>
      </View>
    );
  }

  return (
    <CameraView
      style={{ flex: 1 }}
      facing="back"
    />
  );
}

const styles = StyleSheet.create({
  black: {
    flex: 1,
    backgroundColor: "#000",
    justifyContent: "center",
    alignItems: "center",
  },

  text: {
    color: "white",
    fontSize: 16,
  },
});