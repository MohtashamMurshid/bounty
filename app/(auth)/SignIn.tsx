import { useAuthActions } from "@convex-dev/auth/react";
import { useState } from "react";
import {
  Button,
  TextInput,
  View,
  StyleSheet,
  Text,
  useColorScheme,
} from "react-native";
import { Colors } from "@/constants/Colors"; // adjust path if needed

export default function SignIn() {
  const { signIn } = useAuthActions();
  const [step, setStep] = useState<"signUp" | "signIn">("signIn");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const colorScheme = useColorScheme(); // "light" | "dark"
  const theme = Colors[colorScheme ?? "light"];

  const handleSubmit = async () => {
    setError(""); // clear old error
    if (!email || !password) {
      setError("Please enter both email and password.");
      return;
    }

    try {
      await signIn("password", { email, password, flow: step });
    } catch (err: any) {
      console.error("Auth error:", err);
      setError(err?.message || "Something went wrong. Please try again.");
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <Text style={[styles.title, { color: theme.text }]}>
        {step === "signIn" ? "Welcome Back" : "Create Account"}
      </Text>

      {error ? (
        <Text style={[styles.errorText, { color: "red" }]}>{error}</Text>
      ) : null}

      <TextInput
        style={[
          styles.input,
          {
            borderColor: theme.icon,
            backgroundColor: colorScheme === "dark" ? "#1E1E1E" : "#F5F5F5",
            color: theme.text,
          },
        ]}
        placeholder="Email"
        placeholderTextColor={theme.icon}
        onChangeText={setEmail}
        value={email}
        inputMode="email"
        autoCapitalize="none"
      />

      <TextInput
        style={[
          styles.input,
          {
            borderColor: theme.icon,
            backgroundColor: colorScheme === "dark" ? "#1E1E1E" : "#F5F5F5",
            color: theme.text,
          },
        ]}
        placeholder="Password"
        placeholderTextColor={theme.icon}
        onChangeText={setPassword}
        value={password}
        secureTextEntry
      />

      <View style={styles.buttonWrapper}>
        <Button
          title={step === "signIn" ? "Sign in" : "Sign up"}
          color={theme.tint}
          onPress={handleSubmit}
        />
      </View>

      <Text
        style={[styles.switchText, { color: theme.tint }]}
        onPress={() => setStep(step === "signIn" ? "signUp" : "signIn")}
      >
        {step === "signIn"
          ? "New here? Sign up instead"
          : "Already have an account? Sign in"}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: "600",
    marginBottom: 20,
  },
  input: {
    width: "100%",
    height: 50,
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  buttonWrapper: {
    width: "100%",
    marginVertical: 12,
    borderRadius: 12,
    overflow: "hidden",
  },
  switchText: {
    marginTop: 16,
    fontSize: 14,
  },
  errorText: {
    fontSize: 14,
    marginBottom: 12,
    textAlign: "center",
  },
});
