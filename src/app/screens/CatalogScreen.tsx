import { useRouter } from "expo-router";
import {
    FlatList,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

const MOVIES = [
  {
    id: "1",
    title: "Inception",
    price: "$12.99",
    description:
      "A thief who steals corporate secrets through dream-sharing technology.",
  },
  {
    id: "2",
    title: "The Matrix",
    price: "$9.99",
    description:
      "A computer hacker learns about the true nature of his reality.",
  },
  {
    id: "3",
    title: "Interstellar",
    price: "$14.99",
    description: "A team of explorers travel through a wormhole in space.",
  },
];

export default function CatalogScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <FlatList
        data={MOVIES}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.item}
            onPress={() =>
              router.push({
                pathname: "/screens/DetailsScreen",
                params: {
                  title: item.title,
                  price: item.price,
                  description: item.description,
                },
              })
            }
          >
            <Text style={styles.itemTitle}>{item.title}</Text>
            <Text style={styles.itemPrice}>{item.price}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 10 },
  item: {
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  itemTitle: { fontSize: 18, fontWeight: "bold" },
  itemPrice: { fontSize: 16, color: "#007AFF" },
});
