import { View, Text, StyleSheet } from "react-native";
import { Bell } from "lucide-react-native";
import { Colors } from "../constants/colors";
import { SafeAreaView } from "react-native-safe-area-context";

interface TopBarProps {
  title?: string;
  subtitle?: string;
}

export default function TopBar({
  title = "Lumio",
  subtitle = "Learn Beyond Text",
}: TopBarProps) {
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <View>
          <Text style={styles.logo}>
            {title}
          </Text>

          <Text style={styles.subtitle}>
            {subtitle}
          </Text>
        </View>

        <Bell
          size={24}
          color="#FFFFFF"
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    backgroundColor: "#0F172A",
  },

  container: {
    paddingTop: 8,
    paddingBottom: 8,

    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  logo: {
    fontSize: 28,
    fontWeight: "800",
    color: Colors.primary,
  },

  subtitle: {
    color: "#FFFFFF",
    marginTop: 4,
    fontSize: 14,
  },
});