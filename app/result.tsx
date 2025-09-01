import { useState } from "react";
import { View, Text, TextInput, Pressable, KeyboardAvoidingView, Platform } from "react-native";
import { useLocalSearchParams, router } from "expo-router";
import { saveScore } from "../lib/storage";

export default function ResultScreen() {
  const { score = "0", total = "0" } = useLocalSearchParams<{ score: string; total: string }>();
  const [name, setName] = useState("");

  const onSave = async () => {
    await saveScore({ name: name || "Anonymous", score: Number(score), total: Number(total), at: Date.now() });
    router.replace("/leaderboard");
  };

  return (
    <KeyboardAvoidingView behavior={Platform.select({ ios: "padding", android: undefined })} style={{ flex: 1 }}>
      <View style={{ flex: 1, justifyContent: "center", gap: 16, padding: 24 }}>
        <Text style={{ fontSize: 24, fontWeight: "700", textAlign: "center" }}>ผลคะแนน</Text>
        <Text style={{ textAlign: "center", fontSize: 18 }}>
          คุณได้ {score} / {total}
        </Text>

        <TextInput
          placeholder="ใส่ชื่อสำหรับ Leaderboard"
          value={name}
          onChangeText={setName}
          style={{ borderWidth: 1, borderColor: "#d1d5db", borderRadius: 10, padding: 12 }}
        />

        <Pressable
          onPress={onSave}
          style={{ backgroundColor: "#2563eb", padding: 14, borderRadius: 12 }}
        >
          <Text style={{ color: "white", textAlign: "center", fontWeight: "600" }}>บันทึกคะแนน</Text>
        </Pressable>

        <Pressable
          onPress={() => router.replace("/")}
          style={{ backgroundColor: "#6b7280", padding: 14, borderRadius: 12 }}
        >
          <Text style={{ color: "white", textAlign: "center", fontWeight: "600" }}>กลับหน้าแรก</Text>
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}
