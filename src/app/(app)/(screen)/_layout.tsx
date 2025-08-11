import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="changePassword" />
      <Stack.Screen name="levelTest" />
      <Stack.Screen name="result" />
    </Stack>
  );
}
