import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from "react-native";

import {
  Heart,
  Globe,
  Brain,
  Orbit,
} from "lucide-react-native";

import TopBar from "../../components/TopBar";

export default function LibraryScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.headerSection}>
        <TopBar
          title="Library"
          subtitle="Your Learning Collection"
        />
      </View>

      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.summaryCard}>
          <Text style={styles.summaryNumber}>
            4
          </Text>

          <Text style={styles.summaryText}>
            Saved Concepts
          </Text>
        </View>

        <Text style={styles.sectionTitle}>
          Recently Explored
        </Text>

        <View style={styles.card}>
          <Heart
            size={26}
            color="#2563EB"
          />

          <View style={styles.info}>
            <Text style={styles.cardTitle}>
              Human Heart
            </Text>

            <Text style={styles.cardSubtitle}>
              Biology
            </Text>
          </View>
        </View>

        <View style={styles.card}>
          <Globe
            size={26}
            color="#2563EB"
          />

          <View style={styles.info}>
            <Text style={styles.cardTitle}>
              Planet Earth
            </Text>

            <Text style={styles.cardSubtitle}>
              Geography
            </Text>
          </View>
        </View>

        <View style={styles.card}>
          <Brain
            size={26}
            color="#2563EB"
          />

          <View style={styles.info}>
            <Text style={styles.cardTitle}>
              Human Brain
            </Text>

            <Text style={styles.cardSubtitle}>
              Biology
            </Text>
          </View>
        </View>

        <View style={styles.card}>
          <Orbit
            size={26}
            color="#2563EB"
          />

          <View style={styles.info}>
            <Text style={styles.cardTitle}>
              Solar System
            </Text>

            <Text style={styles.cardSubtitle}>
              Astronomy
            </Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F1F5F9",
  },

  headerSection: {
    backgroundColor: "#0F172A",
    paddingHorizontal: 24,
    paddingBottom: 0,
  },

  content: {
    padding: 24,
  },

  summaryCard: {
    backgroundColor: "#2563EB",
    borderRadius: 24,
    padding: 24,
    marginBottom: 24,
  },

  summaryNumber: {
    color: "#FFF",
    fontSize: 34,
    fontWeight: "800",
  },

  summaryText: {
    color: "#DBEAFE",
    marginTop: 4,
    fontSize: 16,
  },

  sectionTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: "#0F172A",
    marginBottom: 16,
  },

  card: {
    backgroundColor: "#FFF",
    borderRadius: 24,
    padding: 20,
    marginBottom: 14,
    flexDirection: "row",
    alignItems: "center",
  },

  info: {
    marginLeft: 14,
  },

  cardTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#0F172A",
  },

  cardSubtitle: {
    marginTop: 4,
    color: "#64748B",
  },
});