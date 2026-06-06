import { View, Text, StyleSheet } from "react-native";
import { Colors } from "../constants/colors";

export default function HeroSection() {
  return (
    <View style={styles.card}>
      {/* <Text style={styles.logo}>Lumio</Text> */}

      <Text style={styles.title}>
        Learn Beyond Text
      </Text>

      <Text style={styles.subtitle}>
        Explore concepts through AI-powered immersive AR experiences.
      </Text>

      <View style={styles.badge}>
        <Text style={styles.badgeText}>
          10+ Interactive AR Models
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 28,
    padding: 24,
    marginTop: 10,
    marginBottom: 20,

    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 3,
  },

  logo: {
    fontSize: 38,
    fontWeight: "800",
    color: Colors.primary,
  },

  title: {
    fontSize: 28,
    fontWeight: "800",
    color: Colors.textPrimary,
    marginTop: 4,
  },

  subtitle: {
    marginTop: 10,
    fontSize: 16,
    color: Colors.textSecondary,
    lineHeight: 24,
  },

  badge: {
    marginTop: 18,
    alignSelf: "flex-start",
    backgroundColor: "#EFF6FF",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
  },

  badgeText: {
    color: Colors.primary,
    fontWeight: "600",
  },
});