import { Pressable, Text } from "react-native";

export default function AnswerButton({
  title,
  onPress,
}: {
  title: string;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={{
        backgroundColor: "#111827",
        padding: 14,
        borderRadius: 10,
      }}
    >
      <Text style={{ color: "white", fontWeight: "600", textAlign: "center" }}>
        {title}
      </Text>
    </Pressable>
  );
}
