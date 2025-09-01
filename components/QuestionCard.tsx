import { View, Text } from "react-native";
import AnswerButton from "./AnswerButton";
import { QuizQuestion } from "../types";

export default function QuestionCard({
  question,
  onSelect,
}: {
  question: QuizQuestion;
  onSelect: (choice: string) => void;
}) {
  return (
    <View style={{ gap: 12 }}>
      <Text style={{ fontSize: 18, fontWeight: "700" }}>{question.question}</Text>
      <View style={{ gap: 10 }}>
        {question.choices.map((c) => (
          <AnswerButton key={c} title={c} onPress={() => onSelect(c)} />
        ))}
      </View>
    </View>
  );
}
