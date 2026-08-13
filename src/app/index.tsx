import { Routes } from "@/core/routes/routes";
import { Link } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
import ScreenBackground from "../components/background_image_comp";

export default function HomeScreen() {
  return (
    <ScreenBackground>
      <View style={styles.container}>
        <Text style={styles.title}>Practice App</Text>

        <Link href={Routes.login} asChild>
          <Pressable style={styles.primaryButton}>
            <Text style={styles.primaryButtonText}>Log in</Text>
          </Pressable>
        </Link>

        <Link href={Routes.signup} asChild>
          <Pressable style={styles.secondaryButton}>
            <Text style={styles.secondaryButtonText}>Create account</Text>
          </Pressable>
        </Link>
      </View>
    </ScreenBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 24,
    gap: 12,
  },
  title: {
    marginBottom: 20,
    color: "#111827",
    fontSize: 32,
    fontWeight: "700",
    textAlign: "center",
  },
  primaryButton: {
    alignItems: "center",
    borderRadius: 12,
    backgroundColor: "#2563eb",
    paddingVertical: 14,
  },
  primaryButtonText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "600",
  },
  secondaryButton: {
    alignItems: "center",
    borderColor: "#2563eb",
    borderRadius: 12,
    borderWidth: 1,
    paddingVertical: 14,
  },
  secondaryButtonText: {
    color: "#2563eb",
    fontSize: 16,
    fontWeight: "600",
  },
});
