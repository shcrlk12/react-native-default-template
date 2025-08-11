import { store } from "@/redux/store";
import { Stack } from "expo-router";
import { Provider } from "react-redux";

export default function RootLayout() {
  return (
    <Provider store={store}>
      <Stack
        screenOptions={{
          // 헤더 배경색을 파란색으로 변경
          headerStyle: {
            backgroundColor: "#007bff",
          },
          // 헤더 텍스트, 뒤로가기 버튼의 색상을 흰색으로 변경
          headerTintColor: "#fff",
          // 헤더 제목의 글씨체 스타일 변경
          headerTitleStyle: {
            fontWeight: "600", // 굵기 조절
            fontSize: 20, // 글씨 크기 조절
          },
        }}
      >
        <Stack.Screen name="(app)" options={{ headerShown: false }} />
        <Stack.Screen name="(auth)" options={{ headerShown: false }} />
      </Stack>
    </Provider>
  );
}
