import Slider from "@react-native-community/slider";
import { Link } from "expo-router";
import React, { useState } from "react";
import { Alert, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function ControlScreen() {
  const [isShooting, setIsShooting] = useState(false);
  const [voltage, setVoltage] = useState(70); // 70kV
  const [current, setCurrent] = useState(5); // 5mA

  const handleToggleShoot = () => {
    if (isShooting) {
      // X-ray 조사 정지
      Alert.alert("X-ray 정지", "X-ray 조사를 중단합니다.");
      // 여기에 실제 X-ray 정지 로직을 추가
    } else {
      // X-ray 조사 시작
      Alert.alert(
        "X-ray 시작",
        `전압: ${voltage}kV, 전류: ${current}mA로 조사를 시작합니다.`
      );
      // 여기에 실제 X-ray 시작 로직을 추가
    }
    setIsShooting(!isShooting);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>X-ray Exposure</Text>

      <View style={styles.parameterContainer}>
        <Text style={styles.label}>Voltage (kV): {voltage}</Text>
        <Slider
          style={styles.slider}
          minimumValue={50}
          maximumValue={120}
          step={1}
          value={voltage}
          onValueChange={setVoltage}
        />
      </View>

      <View style={styles.parameterContainer}>
        <Text style={styles.label}>Current (mA): {current}</Text>
        <Slider
          style={styles.slider}
          minimumValue={1}
          maximumValue={10}
          step={0.1}
          value={current}
          onValueChange={setCurrent}
        />
      </View>

      <TouchableOpacity
        style={[
          styles.button,
          isShooting ? styles.stopButton : styles.startButton,
        ]}
        onPress={handleToggleShoot}
      >
        <Text style={styles.buttonText}>
          {isShooting ? "Stop Exposure" : "Start Exposure"}
        </Text>
      </TouchableOpacity>

      <Link href="/levelTest">test button</Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f9f9f9",
    padding: 20,
    justifyContent: "center",
  },
  header: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
    color: "#333",
  },
  parameterContainer: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#333",
  },
  slider: {
    width: "100%",
  },
  button: {
    paddingVertical: 15,
    borderRadius: 8,
    marginTop: 30,
  },
  startButton: {
    backgroundColor: "#28a745",
  },
  stopButton: {
    backgroundColor: "#dc3545",
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "center",
  },
});
