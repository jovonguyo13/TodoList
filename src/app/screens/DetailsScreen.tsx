import { useLocalSearchParams, useRouter } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function DetailsScreen() {
  const router = useRouter();
  const { id, title, date } = useLocalSearchParams();

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.header}>Task Details</Text>
        
        <View style={styles.row}>
          <Text style={styles.label}>Task:</Text>
          <Text style={styles.value}>{title}</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Due Date:</Text>
          <Text style={[styles.value, { color: date !== "None" ? "#e67e22" : "#888" }]}>
            {date}
          </Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>ID:</Text>
          <Text style={styles.value}>#{id}</Text>
        </View>
      </View>

      <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
        <Text style={styles.backButtonText}>Back to List</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#f5f5f5", justifyContent: "center" },
  card: {
    backgroundColor: "#fff",
    padding: 25,
    borderRadius: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
    marginBottom: 30,
  },
  header: { fontSize: 24, fontWeight: "bold", marginBottom: 20, color: "#333", textAlign: "center" },
  row: { marginBottom: 15 },
  label: { fontSize: 12, color: "#888", textTransform: "uppercase", fontWeight: "bold", marginBottom: 4 },
  value: { fontSize: 18, color: "#333", fontWeight: "500" },
  backButton: {
    backgroundColor: "#333",
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
  },
  backButtonText: { color: "#fff", fontSize: 16, fontWeight: "bold" },
});