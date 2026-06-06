import {
  View,
  Text,
  StyleSheet,
} from "react-native";

import {
  Atom,
  Dna,
  FlaskConical,
  Globe,
} from "lucide-react-native";

function getIcon(label: string) {
  switch (label) {
    case "Biology":
      return <Dna size={16} color="#2563EB" />;

    case "Physics":
      return <Atom size={16} color="#2563EB" />;

    case "Chemistry":
      return <FlaskConical size={16} color="#2563EB" />;

    default:
      return <Globe size={16} color="#2563EB" />;
  }
}

export default function CategoryChip({
  label,
}: {
  label: string;
}) {
  return (
    <View style={styles.chip}>
      {getIcon(label)}
      <Text style={styles.text}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  chip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,

    backgroundColor: "#FFFFFF",

    paddingHorizontal: 16,
    paddingVertical: 10,

    borderRadius: 24,
    marginRight: 10,
  },

  text: {
    fontWeight: "600",
  },
});