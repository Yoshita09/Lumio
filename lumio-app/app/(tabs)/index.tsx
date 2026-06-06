import React from "react";
import {
  ScrollView,
  View,
  Text,
  StyleSheet,
} from "react-native";

import HeroSection from "../../components/HeroSection";
import SearchBar from "../../components/SearchBar";
import PrimaryButton from "../../components/PrimaryButton";
import CategoryChip from "../../components/CategoryChip";
import ConceptCard from "../../components/ConceptCard";
import TopBar from "../../components/TopBar";


import { FEATURED_CONCEPTS } from "../../constants/concepts";
import { Colors } from "../../constants/colors";

export default function HomeScreen() {
  return (
  <View style={styles.container}>
    <View style={styles.headerSection}>
      <TopBar />
    </View>

    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      
      <HeroSection />
      {/* <ScrollView
  horizontal
  showsHorizontalScrollIndicator={false}
  style={{ marginBottom: 20 }}
>
  <StatsCard
    value="10+"
    label="AR Models"
  />

  <View style={{ width: 12 }} />

  <StatsCard
    value="50+"
    label="Concepts"
  />

  <View style={{ width: 12 }} />

  <StatsCard
    value="AI"
    label="Powered"
  />
</ScrollView> */}

      <SearchBar />

      <PrimaryButton />

      <Text style={styles.sectionTitle}>
        Categories
      </Text>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={{ marginBottom: 24 }}
      >
        <CategoryChip label="Biology" />
        <CategoryChip label="Physics" />
        <CategoryChip label="Chemistry" />
        <CategoryChip label="Geography" />
      </ScrollView>

      <Text style={styles.sectionTitle}>
        Featured Concepts
      </Text>

      {FEATURED_CONCEPTS.map((concept) => (
        <ConceptCard
          key={concept.id}
          title={concept.title}
          subtitle={concept.subtitle}
          icon={concept.icon}
        />
      ))}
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
    paddingBottom: 40,
  },

  sectionTitle: {
    fontSize: 22,
    fontWeight: "700",
    marginTop: 8,
    marginBottom: 14,
    color: Colors.textPrimary,
  },
  headerSection: {
  backgroundColor: "#0F172A",
  
  paddingHorizontal: 24,
  paddingBottom: 0,
},
});