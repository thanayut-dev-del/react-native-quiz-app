import { Link } from "expo-router";
import { View, Text, Pressable } from "react-native";

export default function Home() {
  return (
    <View style={{ flex: 1, justifyContent: "center", gap: 16, padding: 24 }}>
      <Text style={{ fontSize: 24, fontWeight: "700", textAlign: "center" }}>
        React Native Quiz
      </Text>

      <Link href="/quiz" asChild>
        <Pressable
          style={{
            backgroundColor: "#2563eb",
            padding: 16,
            borderRadius: 12,
          }}
        >
          <Text style={{ color: "white", textAlign: "center", fontWeight: "600" }}>
            Start Quiz
          </Text>
        </Pressable>
      </Link>

      <Link href="/leaderboard" asChild>
        <Pressable
          style={{
            backgroundColor: "#10b981",
            padding: 16,
            borderRadius: 12,
          }}
        >
          <Text style={{ color: "white", textAlign: "center", fontWeight: "600" }}>
            Leaderboard
          </Text>
        </Pressable>
      </Link>
    </View>
  );
}
