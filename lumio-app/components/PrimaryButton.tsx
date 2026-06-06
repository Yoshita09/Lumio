import {
  TouchableOpacity,
  Text,
  StyleSheet,
} from "react-native";

import { ScanLine } from "lucide-react-native";
import { Colors } from "../constants/colors";
import { router } from "expo-router";

export default function PrimaryButton() {
  return (
    <TouchableOpacity
  style={styles.button}
  onPress={() => router.push("/scan")}
>
      <ScanLine
        color="#fff"
        size={20}
      />

      <Text style={styles.text}>
        Scan & Discover
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    marginTop: 20,
    backgroundColor: Colors.primary,
    borderRadius: 18,
    paddingVertical: 18,
    marginBottom: 14,

    justifyContent: "center",
    alignItems: "center",

    flexDirection: "row",
    gap: 10,
  },

  text: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16,
  },
});