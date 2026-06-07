import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from "react-native";

import {
  User,
  BookOpen,
  ScanSearch,
  GraduationCap,
} from "lucide-react-native";

import TopBar from "../../components/TopBar";

export default function ProfileScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.headerSection}>
        <TopBar
          title="Profile"
          subtitle="Learning Progress"
        />
      </View>

      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.profileCard}>
          <View style={styles.avatar}>
            <User
              size={40}
              color="#2563EB"
            />
          </View>

          <Text style={styles.name}>
            Yoshita Singhal
          </Text>

          <Text style={styles.role}>
            Lumio Explorer
          </Text>
        </View>

        <Text style={styles.sectionTitle}>
          Learning Statistics
        </Text>

        <View style={styles.statCard}>
          <BookOpen
            size={24}
            color="#2563EB"
          />

          <View style={styles.statInfo}>
            <Text style={styles.statValue}>
              12
            </Text>

            <Text style={styles.statLabel}>
              Concepts Explored
            </Text>
          </View>
        </View>

        <View style={styles.statCard}>
          <ScanSearch
            size={24}
            color="#2563EB"
          />

          <View style={styles.statInfo}>
            <Text style={styles.statValue}>
              8
            </Text>

            <Text style={styles.statLabel}>
              AR Experiences
            </Text>
          </View>
        </View>

        <View style={styles.statCard}>
          <GraduationCap
            size={24}
            color="#2563EB"
          />

          <View style={styles.statInfo}>
            <Text style={styles.statValue}>
              4
            </Text>

            <Text style={styles.statLabel}>
              Subjects Covered
            </Text>
          </View>
        </View>

        <View style={styles.progressCard}>
          <Text style={styles.progressTitle}>
            Achievement
          </Text>

          <Text style={styles.progressText}>
            Completed first AR learning journey with
            Biology and Geography concepts.
          </Text>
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

  profileCard: {
    backgroundColor: "#FFF",
    borderRadius: 28,
    padding: 28,
    alignItems: "center",
    marginBottom: 24,
  },

  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#EFF6FF",
    justifyContent: "center",
    alignItems: "center",
  },

  name: {
    marginTop: 16,
    fontSize: 24,
    fontWeight: "800",
    color: "#0F172A",
  },

  role: {
    marginTop: 6,
    color: "#64748B",
    fontSize: 15,
  },

  sectionTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: "#0F172A",
    marginBottom: 16,
  },

  statCard: {
    backgroundColor: "#FFF",
    borderRadius: 24,
    padding: 20,
    marginBottom: 14,
    flexDirection: "row",
    alignItems: "center",
  },

  statInfo: {
    marginLeft: 14,
  },

  statValue: {
    fontSize: 24,
    fontWeight: "800",
    color: "#0F172A",
  },

  statLabel: {
    color: "#64748B",
    marginTop: 2,
  },

  progressCard: {
    backgroundColor: "#2563EB",
    borderRadius: 24,
    padding: 24,
    marginTop: 12,
    marginBottom: 30,
  },

  progressTitle: {
    color: "#FFF",
    fontSize: 20,
    fontWeight: "700",
  },

  progressText: {
    color: "#DBEAFE",
    marginTop: 8,
    lineHeight: 22,
  },
});