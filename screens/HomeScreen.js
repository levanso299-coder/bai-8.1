import { Image, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";

export default function HomeScreen() {
  return (
    <ScrollView style={styles.container}>

      <Text style={styles.title}>Explorer</Text>

      <TextInput
        placeholder="Search for meals or area"
        style={styles.search}
      />

      <Text style={styles.section}>Top Categories</Text>

      <View style={styles.row}>
        <View style={styles.category}>
          <Text>🍕</Text>
          <Text>Pizza</Text>
        </View>

        <View style={styles.category}>
          <Text>🍔</Text>
          <Text>Burgers</Text>
        </View>

        <View style={styles.category}>
          <Text>🥩</Text>
          <Text>Steak</Text>
        </View>
      </View>

      <Text style={styles.section}>Popular Items</Text>

      <View style={styles.foodCard}>
        <Image
          source={{ uri: "https://picsum.photos/200" }}
          style={styles.image}
        />
        <Text>Food 1</Text>
        <Text>$1</Text>
      </View>

      <View style={styles.foodCard}>
        <Image
          source={{ uri: "https://picsum.photos/201" }}
          style={styles.image}
        />
        <Text>Food 2</Text>
        <Text>$3</Text>
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 10
  },

  search: {
    borderWidth: 1,
    borderRadius: 10,
    padding: 10,
    marginBottom: 20
  },

  section: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20
  },

  category: {
    alignItems: "center",
    backgroundColor: "#f2f2f2",
    padding: 15,
    borderRadius: 10,
    width: 90
  },

  foodCard: {
    backgroundColor: "#fff",
    padding: 10,
    borderRadius: 10,
    marginBottom: 15,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5
  },

  image: {
    width: "100%",
    height: 120,
    borderRadius: 10,
    marginBottom: 5
  }
});