import { View, TextInput, StyleSheet } from "react-native";
import { Search } from "lucide-react-native";
import { Colors } from "../constants/colors";

export default function SearchBar() {
  return (
    <View style={styles.container}>
      <Search
        size={20}
        color={Colors.textSecondary}
      />

      <TextInput
        placeholder="Search any concept..."
        style={styles.input}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    paddingHorizontal: 16,
    paddingVertical: 14,
    gap: 10,
  },

  input: {
    flex: 1,
    fontSize: 16,
  },
});