import { RootStackParamList } from "@/config/navigatorPram";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Stack, useNavigation } from "expo-router";
import { useRef, useState } from "react";
import { Animated, Dimensions, StyleSheet } from "react-native";
import Question from "../../../components/question";

type LevelTestScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  "levelTest"
>;

export default function LevelTestScreen() {
  const [currentQuizIndex, setCurrentQuizIndex] = useState<number>(0); // 현재 퀴즈 인덱스 상태
  const translateX = useRef(new Animated.Value(0)).current; // Animated.Value 사용
  const navigation = useNavigation<LevelTestScreenNavigationProp>(); // 타입 미지정

  const { width, height } = Dimensions.get("window");

  const handleNextQuiz = () => {
    if (currentQuizIndex < 2 - 1) {
      const nextIndex = currentQuizIndex + 1;
      setCurrentQuizIndex(nextIndex);
      // 화면 너비에 따라 translateX 값 계산 (예시: 화면 너비를 400으로 가정)
      Animated.timing(translateX, {
        toValue: -width * nextIndex, // 목표 값 (다음 페이지로 이동)
        duration: 300, // 애니메이션 지속 시간 (0.3초)
        useNativeDriver: true, // 네이티브 드라이버 사용 (성능 향상)
      }).start();
    } else {
      navigation.navigate("result");
    }
  };

  const handlePrevQuiz = () => {
    if (currentQuizIndex > 0) {
      const prevIndex = currentQuizIndex - 1;
      setCurrentQuizIndex(prevIndex);
      Animated.timing(translateX, {
        toValue: -width * prevIndex, // 목표 값 (이전 페이지로 이동)
        duration: 300,
        useNativeDriver: true,
      }).start();
    }
  };

  return (
    <>
      <Stack.Screen options={{ title: "Oops! This screen doesn't exist." }} />
      <Animated.View
        style={[styles.container, { transform: [{ translateX }] }]}
      >
        <Question
          asnwer={1}
          level={1}
          number={1}
          options={["Aku", "kamu", "Kita"]}
          question="나는"
          quizType={1}
          key={0}
          onSelect={(a) => {}}
          onNext={() => {
            handleNextQuiz();
          }}
          onPrev={() => {
            handlePrevQuiz();
          }}
        ></Question>

        <Question
          asnwer={1}
          level={2}
          number={2}
          options={["Aku", "kamu", "Kita"]}
          question="나는"
          quizType={1}
          key={2}
          onSelect={(a) => {}}
          onNext={() => {
            handleNextQuiz();
          }}
          onPrev={() => {
            handlePrevQuiz();
          }}
        ></Question>
      </Animated.View>
    </>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    flexDirection: "row",
  },
});
