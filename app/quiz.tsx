import { useMemo, useState } from "react";
import { View, Text, Pressable, Alert } from "react-native";
import { router } from "expo-router";
import { getQuestionPool } from "../lib/questions";
import QuestionCard from "../components/QuestionCard";

export default function QuizScreen() {
  const questions = useMemo(() => getQuestionPool(20), []);
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const current = questions[index];

  const onSelect = (choice: string) => {
    const correct = choice === current.correctAnswer;
    if (correct) setScore((s) => s + 1);
    if (index + 1 < questions.length) {
      setIndex((i) => i + 1);
    } else {
      router.push({ pathname: "/result", params: { score: String(score + (correct ? 1 : 0)), total: String(questions.length) } });
    }
  };

  return (
    <View style={{ flex: 1, padding: 16, gap: 12 }}>
      <Text style={{ textAlign: "center" }}>
        ข้อที่ {index + 1} / {questions.length}
      </Text>
      <QuestionCard question={current} onSelect={onSelect} />
      <Pressable
        onPress={() => {
          Alert.alert("ยืนยัน", "ออกจากแบบทดสอบ?", [
            { text: "ยกเลิก", style: "cancel" },
            { text: "ออก", style: "destructive", onPress: () => router.replace("/") },
          ]);
        }}
        style={{ padding: 12, borderRadius: 8, backgroundColor: "#ef4444", marginTop: "auto" }}
      >
        <Text style={{ color: "white", textAlign: "center", fontWeight: "600" }}>ยกเลิก</Text>
      </Pressable>
    </View>
  );
}
