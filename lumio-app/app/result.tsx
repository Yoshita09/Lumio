import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { router } from "expo-router";
import {
  ScanSearch,
  Heart,
  Globe,
  BookOpen,
  Sparkles,
} from "lucide-react-native";

export default function ResultScreen() {
  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.pageTitle}>
        Detection Results
      </Text>

      <Text style={styles.pageSubtitle}>
        AI successfully identified learning concepts
      </Text>

      {/* Detection Card */}

      <View style={styles.card}>
        <View style={styles.row}>
          <ScanSearch
            size={22}
            color="#2563EB"
          />

          <Text style={styles.cardTitle}>
            Detected Objects
          </Text>
        </View>

        <View style={styles.detectedItem}>
          <Heart
            size={18}
            color="#2563EB"
          />

          <Text style={styles.detectedText}>
            Human Heart
          </Text>
        </View>

        <View style={styles.detectedItem}>
          <Globe
            size={18}
            color="#2563EB"
          />

          <Text style={styles.detectedText}>
            Planet Earth
          </Text>
        </View>
      </View>

      {/* Generated Content */}

      <View style={styles.card}>
        <View style={styles.row}>
          <Sparkles
            size={22}
            color="#2563EB"
          />

          <Text style={styles.cardTitle}>
            Generated Learning Material
          </Text>
        </View>

        <View style={styles.conceptCard}>
          <View style={styles.conceptHeader}>
            <Heart
              size={20}
              color="#2563EB"
            />

            <Text style={styles.conceptTitle}>
              Human Heart
            </Text>
          </View>

          <Text style={styles.category}>
            Biology
          </Text>

          <Text style={styles.description}>
            The heart is a muscular organ responsible for pumping blood
            throughout the body and supplying oxygen to tissues.
          </Text>
        </View>

        <View style={styles.conceptCard}>
          <View style={styles.conceptHeader}>
            <Globe
              size={20}
              color="#2563EB"
            />

            <Text style={styles.conceptTitle}>
              Planet Earth
            </Text>
          </View>

          <Text style={styles.category}>
            Geography
          </Text>

          <Text style={styles.description}>
            Earth is the third planet from the Sun and the only known
            planet that supports life.
          </Text>
        </View>
      </View>

      {/* AR Button */}

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/ar")}
      >
        <BookOpen
          size={20}
          color="white"
        />

        <Text style={styles.buttonText}>
          Launch AR Experience
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F1F5F9",
  },

  content: {
    padding: 24,
    paddingBottom: 40,
  },

  pageTitle: {
    fontSize: 32,
    fontWeight: "800",
    color: "#0F172A",
  },

  pageSubtitle: {
    color: "#64748B",
    marginTop: 8,
    marginBottom: 24,
    fontSize: 16,
  },

  card: {
    backgroundColor: "white",
    borderRadius: 24,
    padding: 20,
    marginBottom: 20,
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 18,
  },

  cardTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#0F172A",
  },

  detectedItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 14,
  },

  detectedText: {
    fontSize: 17,
    fontWeight: "600",
    color: "#334155",
  },

  conceptCard: {
    backgroundColor: "#F8FAFC",
    borderRadius: 18,
    padding: 16,
    marginBottom: 14,
  },

  conceptHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },

  conceptTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#0F172A",
  },

  category: {
    color: "#2563EB",
    marginTop: 8,
    fontWeight: "600",
  },

  description: {
    color: "#475569",
    marginTop: 10,
    lineHeight: 22,
  },

  button: {
    backgroundColor: "#2563EB",
    borderRadius: 18,
    paddingVertical: 18,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    gap: 10,
    marginTop: 8,
  },

  buttonText: {
    color: "white",
    fontWeight: "700",
    fontSize: 16,
  },
});