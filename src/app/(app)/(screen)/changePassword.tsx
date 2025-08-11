import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Alert,
} from "react-native";
import { Stack, router } from "expo-router";

export default function ChangePasswordScreen() {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleChangePassword = () => {
    // 1. 유효성 검사
    if (newPassword !== confirmPassword) {
      Alert.alert(
        "비밀번호 불일치",
        "새 비밀번호와 확인 비밀번호가 일치하지 않습니다."
      );
      return;
    }

    if (newPassword.length < 6) {
      Alert.alert("비밀번호 오류", "새 비밀번호는 6자 이상이어야 합니다.");
      return;
    }

    // 2. 실제 비밀번호 변경 API 호출 로직
    // 예: axios.post('/api/change-password', { currentPassword, newPassword });
    // 이 예시에서는 API 호출 대신 성공 메시지를 띄웁니다.
    Alert.alert("비밀번호 변경 성공", "비밀번호가 성공적으로 변경되었습니다.", [
      {
        text: "확인",
        onPress: () => {
          // 변경 성공 후 이전 페이지로 돌아갑니다.
          router.back();
        },
      },
    ]);
  };

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: "비밀번호 변경" }} />

      <Text style={styles.label}>현재 비밀번호</Text>
      <TextInput
        style={styles.input}
        value={currentPassword}
        onChangeText={setCurrentPassword}
        secureTextEntry
      />

      <Text style={styles.label}>새 비밀번호</Text>
      <TextInput
        style={styles.input}
        value={newPassword}
        onChangeText={setNewPassword}
        secureTextEntry
      />

      <Text style={styles.label}>새 비밀번호 확인</Text>
      <TextInput
        style={styles.input}
        value={confirmPassword}
        onChangeText={setConfirmPassword}
        secureTextEntry
      />

      <TouchableOpacity style={styles.button} onPress={handleChangePassword}>
        <Text style={styles.buttonText}>변경 완료</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f9f9f9",
    padding: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: "bold",
    marginTop: 20,
    marginBottom: 5,
  },
  input: {
    height: 45,
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    paddingHorizontal: 15,
    fontSize: 16,
  },
  button: {
    backgroundColor: "#007bff",
    paddingVertical: 15,
    borderRadius: 8,
    marginTop: 30,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
});
