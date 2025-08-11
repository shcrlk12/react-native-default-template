import { View, Text, StyleSheet, TouchableOpacity, Alert } from "react-native";
import { Link, Stack } from "expo-router";

// 앱 버전은 package.json 파일에서 가져오는 것이 좋습니다.
// 여기서는 예시로 '1.0.0'을 사용합니다.
const APP_VERSION = "1.0.0";

export default function MyInfoScreen() {
  const userId = "user1234"; // 실제로는 로그인된 유저의 아이디를 가져와야 합니다.

  const handleChangePassword = () => {
    Alert.alert("비밀번호 변경", "비밀번호 변경 페이지로 이동합니다.");
    // 실제로는 여기에 비밀번호 변경 페이지로 이동하는 로직을 추가합니다.
    // 예: router.push('/change-password');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>My Information</Text>
      <View style={styles.section}>
        <Text style={styles.label}>User ID</Text>
        <Text style={styles.value}>{userId}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>Password Change</Text>
        <TouchableOpacity style={styles.button} onPress={handleChangePassword}>
          <Link href="/changePassword">
            <Text style={styles.buttonText}>Change</Text>
          </Link>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f9f9f9",
    padding: 20,
  },
  header: {
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 20,
    marginBottom: 10,
    color: "#333",
  },
  section: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 15,
    paddingHorizontal: 10,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  label: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
  },
  value: {
    fontSize: 16,
    color: "#666",
  },
  button: {
    paddingVertical: 8,
    paddingHorizontal: 15,
    backgroundColor: "#007bff",
    borderRadius: 5,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },
});
