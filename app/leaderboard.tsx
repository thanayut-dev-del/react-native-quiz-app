import { useEffect, useState } from "react";
import { View, Text, FlatList, Pressable } from "react-native";
import { router } from "expo-router";
import { getScores, Score } from "../lib/storage";

export default function Leaderboard() {
  const [items, setItems] = useState<Score[]>([]);

  useEffect(() => {
    (async () => {
      const data = await getScores();
      data.sort((a, b) => (b.score - a.score) || (b.at - a.at));
      setItems(data.slice(0, 100));
    })();
  }, []);

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <Text style={{ fontSize: 24, fontWeight: "700", textAlign: "center", marginBottom: 12 }}>
        Leaderboard
      </Text>

      <FlatList
        data={items}
        keyExtractor={(it, i) => String(it.at) + "_" + i}
        renderItem={({ item, index }) => (
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              paddingVertical: 10,
              borderBottomWidth: 1,
              borderColor: "#e5e7eb",
              gap: 12,
            }}
          >
            <Text style={{ width: 28, textAlign: "center", fontWeight: "700" }}>{index + 1}</Text>
            <View style={{ flex: 1 }}>
              <Text style={{ fontWeight: "600" }}>{item.name}</Text>
              <Text style={{ color: "#6b7280" }}>{new Date(item.at).toLocaleString()}</Text>
            </View>
            <Text style={{ fontWeight: "700" }}>
              {item.score}/{item.total}
            </Text>
          </View>
        )}
        ListEmptyComponent={
          <Text style={{ textAlign: "center", color: "#6b7280", marginTop: 16 }}>
            ยังไม่มีคะแนน — ลองทำแบบทดสอบดู!
          </Text>
        }
      />

      <Pressable
        onPress={() => router.replace("/")}
        style={{ backgroundColor: "#6b7280", padding: 14, borderRadius: 12, marginTop: 16 }}
      >
        <Text style={{ color: "white", textAlign: "center", fontWeight: "600" }}>กลับหน้าแรก</Text>
      </Pressable>
    </View>
  );
}
