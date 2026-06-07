import { View, Text, StyleSheet } from "react-native";

export default function ARScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>AR Scanner</Text>

      <View style={styles.cameraPlaceholder}>
        <Text style={styles.scanText}>
          Point your camera at a supported learning object
        </Text>
      </View>

      <Text style={styles.footer}>
        Move your device to begin scanning
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
    justifyContent: "center",
    alignItems: "center",
  },

  cameraPlaceholder: {
    width: "85%",
    height: "60%",
    borderWidth: 2,
    borderColor: "#00E5FF",
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
  },

  title: {
    color: "white",
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 20,
  },

  scanText: {
    color: "#ccc",
    textAlign: "center",
    paddingHorizontal: 20,
  },

  footer: {
    color: "#888",
    marginTop: 20,
  },
});