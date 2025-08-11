import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Stack } from "expo-router";
import * as Linking from "expo-linking";

// 실제 앱에서는 블루투스 모듈에서 연결된 장치 이름을 가져와야 합니다.
const connectedBluetoothDevice = "X-ray Device-01";
const lastRadiationTime = "2025년 8월 11일 오후 2:30"; // 실제로는 상태 관리를 통해 업데이트됩니다.

const APP_INFO = {
  version: "1.0.0v",
  developer: "Picopack",
  contact: "help@example.com",
};
import Icon from "react-native-vector-icons/FontAwesome";

export default function SettingsScreen() {
  const handleOpenAppSettings = () => {
    // 앱 설정 페이지로 이동하는 기능 (iOS/Android)
    Linking.openSettings();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Device</Text>
      <View style={styles.section}>
        <Text style={styles.label}>Connect Status</Text>
        {/* 초록색 동그라미 아이콘 */}
        <Icon
          name="circle"
          size={20}
          color="#28a745" // 초록색
          style={styles.icon}
        />
        {/* <Icon
          name="circle"
          size={20}
          color="#dc3545" // 빨간색
          style={styles.icon}
        /> */}
      </View>
      <View style={styles.section}>
        <Text style={styles.label}>Device Name</Text>
        <Text style={styles.value}>{connectedBluetoothDevice || "-"}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>Last Exposure Time</Text>
        <Text style={styles.value}>{lastRadiationTime}</Text>
      </View>

      <Text style={styles.header}>App</Text>
      <View style={styles.section}>
        <Text style={styles.label}>Version</Text>
        <Text style={styles.value}>{APP_INFO.version}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>Developer</Text>
        <Text style={styles.value}>{APP_INFO.developer}</Text>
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
    color: "#333",
  },
  value: {
    fontSize: 16,
    color: "#666",
  },
  icon: {
    marginRight: 5,
  },
});
