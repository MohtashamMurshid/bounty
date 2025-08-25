import {
  View,
  Text,
  StyleSheet,
  TextInput,
  Pressable,
  ScrollView,
  FlatList,
  SafeAreaView,
} from "react-native";
import { useColorScheme } from "@/hooks/useColorScheme.web";
import { Colors } from "@/constants/Colors";
import { Ionicons } from "@expo/vector-icons";

export default function Index() {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? "light"];

  const sampleBounties = {
    "Standing in line": [
      {
        id: "1",
        title: "Wait in line for PS6",
        price: "$14",
        time: "4H aprox.",
        rating: 4,
      },
      {
        id: "2",
        title: "Queue for music concert",
        price: "$12",
        time: "3H aprox.",
        rating: 3.5,
      },
    ],
    Cleaning: [
      {
        id: "3",
        title: "Cleaning home garage",
        price: "$20",
        time: "1H aprox.",
        rating: 4.5,
      },
      {
        id: "4",
        title: "Mop apartment",
        price: "$18",
        time: "2H aprox.",
        rating: 5,
      },
    ],
  };

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.background }]}
    >
      {/* Header */}
      <View style={[styles.header, { backgroundColor: theme.tint }]}>
        <Text style={styles.headerText}>Bounties around you</Text>
        <Pressable style={styles.bountyButton}>
          <Ionicons name="add" size={18} color={theme.tint} />
          <Text style={[styles.bountyButtonText, { color: theme.tint }]}>
            Post
          </Text>
        </Pressable>
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 100 }}>
        {/* Search */}
        <View style={styles.searchRow}>
          <View style={styles.searchBox}>
            <Ionicons name="search" size={18} color="#999" />
            <TextInput
              placeholder="Search for tasks..."
              placeholderTextColor="#999"
              style={styles.searchInput}
            />
          </View>
          <Pressable style={styles.filterButton}>
            <Ionicons name="options" size={20} color="#6A0DAD" />
          </Pressable>
        </View>

        {/* Category chips */}
        <View style={styles.chipRow}>
          <Pressable style={styles.chip}>
            <Text style={styles.chipText}>Food</Text>
          </Pressable>
          <Pressable style={styles.chip}>
            <Text style={styles.chipText}>Errands</Text>
          </Pressable>
          <Pressable style={styles.chip}>
            <Text style={styles.chipText}>Cleaning</Text>
          </Pressable>
        </View>

        {/* Sections */}
        {Object.entries(sampleBounties).map(([section, items]) => (
          <View key={section} style={{ marginVertical: 16 }}>
            <Text style={styles.sectionTitle}>{section} ›</Text>
            <FlatList
              horizontal
              data={items}
              keyExtractor={(item) => item.id}
              showsHorizontalScrollIndicator={false}
              renderItem={({ item }) => (
                <View style={styles.card}>
                  <Ionicons name="people" size={32} color="#6A0DAD" />
                  <Text style={styles.cardTitle}>{item.title}</Text>
                  <Text style={styles.cardPrice}>{item.price}</Text>
                  <Text style={styles.cardTime}>{item.time}</Text>
                </View>
              )}
            />
          </View>
        ))}
      </ScrollView>

      {/* Floating Action Button */}
      <Pressable style={styles.fab}>
        <Ionicons name="add" size={28} color="#fff" />
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F5F7FA" },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 20,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    elevation: 3,
  },
  headerText: { fontSize: 20, fontWeight: "700", color: "#fff" },

  bountyButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 25,
    paddingVertical: 6,
    paddingHorizontal: 14,
    elevation: 2,
  },
  bountyButtonText: { marginLeft: 6, fontWeight: "600" },

  searchRow: { flexDirection: "row", paddingHorizontal: 20, marginTop: 16 },
  searchBox: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 30,
    paddingHorizontal: 14,
    height: 44,
    backgroundColor: "#fff",
    elevation: 2,
  },
  searchInput: { flex: 1, marginLeft: 8, fontSize: 15, color: "#333" },
  filterButton: {
    marginLeft: 12,
    borderRadius: 30,
    width: 44,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#fff",
    elevation: 2,
  },

  chipRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingHorizontal: 20,
    marginTop: 20,
  },
  chip: {
    borderColor: "#6A0DAD",
    borderWidth: 1.5,
    paddingVertical: 8,
    paddingHorizontal: 18,
    borderRadius: 25,
    backgroundColor: "#fff",
    elevation: 1,
  },
  chipText: { fontSize: 14, fontWeight: "600", color: "#6A0DAD" },

  sectionTitle: {
    fontSize: 17,
    fontWeight: "700",
    marginHorizontal: 20,
    marginBottom: 10,
    color: "#333",
  },
  card: {
    backgroundColor: "#fff",
    padding: 14,
    borderRadius: 16,
    marginHorizontal: 12,
    width: 180,
    alignItems: "flex-start",
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 6,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: "600",
    marginVertical: 6,
    color: "#222",
  },
  cardPrice: { fontSize: 16, fontWeight: "700", color: "#6A0DAD" },
  cardTime: { fontSize: 13, color: "#777" },

  fab: {
    position: "absolute",
    bottom: 70,
    right: 24,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "#6A0DAD",
    alignItems: "center",
    justifyContent: "center",
    elevation: 5,
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 8,
  },
});
