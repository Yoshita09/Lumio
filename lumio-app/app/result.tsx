import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { router } from "expo-router";

export default function ResultScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Human Heart</Text>

      <Text style={styles.category}>
        Biology
      </Text>

      <Text style={styles.description}>
        The heart is a muscular organ that pumps blood throughout the body.
      </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/ar")}
      >
        <Text style={styles.buttonText}>
          Launch AR Experience
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    justifyContent: "center",
  },

  title: {
    fontSize: 34,
    fontWeight: "800",
  },

  category: {
    marginTop: 8,
    color: "#2563EB",
    fontWeight: "600",
  },

  description: {
    marginTop: 20,
    lineHeight: 24,
    fontSize: 16,
  },

  button: {
    backgroundColor: "#2563EB",
    marginTop: 40,
    padding: 18,
    borderRadius: 18,
    alignItems: "center",
  },

  buttonText: {
    color: "#FFF",
    fontWeight: "700",
  },
});