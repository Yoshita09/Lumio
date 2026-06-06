import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
} from "react-native";

import { Camera, Image, Sparkles } from "lucide-react-native";
import { router } from "expo-router";

import { Colors } from "../../constants/colors";
import TopBar from "../../components/TopBar";

export default function ScanScreen() {
  const [concept, setConcept] = useState("");

  return (
        <View style={styles.container}> 
        <View style={styles.headerSection}>
        <TopBar
  title="Scan"
  subtitle="Discover Concepts"
/>
    </View>
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
    >
    

      <Text style={styles.subtitle}>
        Turn images, diagrams and text into interactive AR learning.
      </Text>

      <TouchableOpacity style={styles.card}>
        <Camera size={28} color="#2563EB" />

        <View>
          <Text style={styles.cardTitle}>
            Camera Scan
          </Text>

          <Text style={styles.cardSubtitle}>
            Scan textbook diagrams
          </Text>
        </View>
      </TouchableOpacity>

      <TouchableOpacity style={styles.card}>
        <Image size={28} color="#2563EB" />

        <View>
          <Text style={styles.cardTitle}>
            Upload Image
          </Text>

          <Text style={styles.cardSubtitle}>
            Choose from gallery
          </Text>
        </View>
      </TouchableOpacity>

      <Text style={styles.label}>
        Type Concept
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Heart, Brain, DNA..."
        value={concept}
        onChangeText={setConcept}
      />

      <TouchableOpacity
  style={styles.button}
  onPress={() => router.push("/result")}
>
        <Sparkles color="white" size={20} />

        <Text style={styles.buttonText}>
          Generate AR Experience
        </Text>
      </TouchableOpacity>
    </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },

  content: {
    padding: 24,
  },

  title: {
    fontSize: 30,
    fontWeight: "800",
    color: Colors.textPrimary,
  },

  subtitle: {
    marginTop: 0,
    marginBottom: 18,
    color: Colors.textSecondary,
    lineHeight: 22,
  },

  card: {
    backgroundColor: "#FFF",
    borderRadius: 20,
    padding: 20,
    marginBottom: 16,

    flexDirection: "row",
    gap: 16,
    alignItems: "center",
  },

  cardTitle: {
    fontSize: 18,
    fontWeight: "700",
  },

  cardSubtitle: {
    marginTop: 4,
    color: Colors.textSecondary,
  },

  label: {
    fontWeight: "700",
    marginTop: 10,
    marginBottom: 10,
  },

  input: {
    backgroundColor: "#FFF",
    borderRadius: 16,
    padding: 16,
  },

  button: {
    backgroundColor: "#2563EB",
    marginTop: 20,
    borderRadius: 18,
    padding: 18,

    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 10,
  },

  buttonText: {
    color: "white",
    fontWeight: "700",
    fontSize: 16,
  },
    headerSection: {
  backgroundColor: "#0F172A",
  
  paddingHorizontal: 24,
  paddingBottom: 0,
    }
});