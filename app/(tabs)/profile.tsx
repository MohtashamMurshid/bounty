import { Link } from "expo-router";
import { View, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Profile() {
  return (
    <SafeAreaView>
      <Text style={{ fontSize: 24, fontWeight: "bold", color: "white" }}>
        Profile
      </Text>
      <Link href="/(auth)/SignIn" style={{ color: "white" }}>
        Sign In
      </Link>
    </SafeAreaView>
  );
}
