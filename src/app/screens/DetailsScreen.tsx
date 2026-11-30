import { useLocalSearchParams, useRouter } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function DetailsScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();

  // Get the data passed from the Home screen
  const { title, id } = params;

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Task Details</Text>
      
      <View style={styles.card}>
        <Text style={styles.label}>Task Name:</Text>
        <Text style={styles.title}>{title}</Text>
        
        <Text style={styles.label}>Task ID:</Text>
        <Text style={styles.description}>#{id}</Text>
      </View>

      <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
        <Text style={styles.backButtonText}>Back to List</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#f5f5f5", justifyContent: "center" },
  header: { fontSize: 24, fontWeight: "bold", marginBottom: 20, textAlign: "center" },
  card: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    marginBottom: 30,
  },
  label: { fontSize: 14, color: "#888", marginBottom: 5, textTransform: "uppercase" },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 20 },
  description: { fontSize: 16, color: "#333" },
  backButton: {
    backgroundColor: "#333",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
  },
  backButtonText: { color: "#fff", fontSize: 16, fontWeight: "bold" },
});