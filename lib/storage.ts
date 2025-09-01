import AsyncStorage from "@react-native-async-storage/async-storage";

export type Score = { name: string; score: number; total: number; at: number };

const KEY = "leaderboard:v1";

export async function getScores(): Promise<Score[]> {
  try {
    const raw = await AsyncStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Score[]) : [];
  } catch {
    return [];
  }
}

export async function saveScore(s: Score) {
  const items = await getScores();
  items.push(s);
  await AsyncStorage.setItem(KEY, JSON.stringify(items));
}
