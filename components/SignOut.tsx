import { useAuthActions } from "@convex-dev/auth/react";
import {
  Pressable,
  Text,
  StyleSheet,
  useColorScheme,
  View,
} from "react-native";
import { Authenticated, Unauthenticated, AuthLoading } from "convex/react";
import { Colors } from "@/constants/Colors"; // adjust path if needed

export function SignOut() {
  const { signOut } = useAuthActions();
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? "light"];

  return (
    <>
      <AuthLoading>
        <Text style={{ color: theme.icon, fontSize: 14 }}>
          Checking auth...
        </Text>
      </AuthLoading>

      <Authenticated>
        <Pressable
          style={[styles.button, { backgroundColor: theme.tint }]}
          onPress={signOut}
        >
          <Text style={[styles.text, { color: theme.background }]}>
            Sign out
          </Text>
        </Pressable>
      </Authenticated>

      <Unauthenticated>
        <View>
          <Text style={{ color: theme.icon, fontSize: 14 }}>
            You are not signed in
          </Text>
        </View>
      </Unauthenticated>
    </>
  );
}

const styles = StyleSheet.create({
  button: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 12,
  },
  text: {
    fontSize: 16,
    fontWeight: "bold",
  },
});
