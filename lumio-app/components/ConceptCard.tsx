import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from "react-native";

import {
  Heart,
  Brain,
  Dna,
  Globe,
  ChevronRight,
} from "lucide-react-native";

import { Colors } from "../constants/colors";

function getIcon(icon: string) {
  switch (icon) {
    case "heart":
      return <Heart color="#EF4444" size={24} />;

    case "brain":
      return <Brain color="#8B5CF6" size={24} />;

    case "dna":
      return <Dna color="#06B6D4" size={24} />;

    default:
      return <Globe color="#10B981" size={24} />;
  }
}

export default function ConceptCard({
  title,
  subtitle,
  icon,
  onPress,
}: {
  title: string;
  subtitle: string;
  icon: string;
  onPress?: () => void;
}) {
  return (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.8}
      onPress={onPress}
    >
      <View style={styles.left}>
        {getIcon(icon)}

        <View>
          <Text style={styles.title}>
            {title}
          </Text>

          <Text style={styles.subtitle}>
            {subtitle}
          </Text>
        </View>
      </View>

      <ChevronRight
        size={18}
        color={Colors.textSecondary}
      />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    padding: 18,
    borderRadius: 18,

    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",

    marginBottom: 12,
  },

  left: {
    flexDirection: "row",
    gap: 14,
    alignItems: "center",
  },

  title: {
    fontSize: 16,
    fontWeight: "700",
  },

  subtitle: {
    color: Colors.textSecondary,
    marginTop: 4,
  },
});