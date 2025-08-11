import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

type QuestionProps = {
  title: string;
  totalQuizNumber: number;
  successQuizNumber: number;
  onNext: () => void;
};
const Result = ({
  title,
  totalQuizNumber,
  successQuizNumber,
  onNext,
}: QuestionProps) => {
  return (
    <View style={styles.container}>
      {/* 문제 제목 */}
      <View style={styles.questionTextContainer}>
        <Text style={styles.questionNumber}>{title}</Text>
      </View>
      {/* 선택할 수 있는 항목들 */}
      <View style={styles.questionOptions}>
        <Text>{`${successQuizNumber}/${totalQuizNumber}`}</Text>
      </View>
      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.submitButton}>
          <Text style={styles.submitText} onPress={onNext}>
            틀린문제 보러 가기
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    width: "100%",
    backgroundColor: "#fff",
    borderRadius: 10,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 5,
    elevation: 3,
    justifyContent: "center",
    alignItems: "center",
  },
  questionTextContainer: {
    width: "100%",
    position: "relative",
    display: "flex",
    alignItems: "center",
  },
  questionNumber: {
    left: 3,
    position: "absolute",
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#333",
  },
  questionText: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#333",
  },
  questionOptions: {
    flexDirection: "row", // 가로 방향으로 정렬
    flexWrap: "wrap", // 공간이 부족하면 다음 줄로 넘김
    justifyContent: "space-between", // 항목 사이 공간을 균등하게 배분
  },
  optionButton: {
    width: "48%", // 한 줄에 두 개씩
    // width: '31%', // 한 줄에 세 개씩
    padding: 15,
    backgroundColor: "#f0f0f0",
    borderRadius: 8,
    marginBottom: 10,
    alignItems: "center",
  },
  selectedOption: {
    backgroundColor: "#add8e6", // 선택된 항목의 배경색
    borderWidth: 2,
    borderColor: "#007bff",
  },
  optionText: {
    fontSize: 16,
    color: "#333",
  },
  buttonContainer: {
    display: "flex",
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  submitButton: {
    width: "30%",
    padding: 10,
    backgroundColor: "#28a745",
    borderRadius: 8,
    marginBottom: 10,
    alignItems: "center",
  },
  submitText: {
    fontSize: 16,
    color: "#f0f0f0",
    fontWeight: "600",
  },
});

export default Result;
