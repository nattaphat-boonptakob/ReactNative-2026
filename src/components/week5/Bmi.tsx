import React, { useState } from "react";
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { FontAwesome6 } from "@react-native-vector-icons/fontawesome6";

export default function Bmi() {
  const [weight, setWeight] = useState("70");
  const [height, setHeight] = useState("170");
  const [bmi, setBmi] = useState("24.22");
  const [description, setDescription] = useState("Normal");
  const [statusColor, setStatusColor] = useState("#2ECC71"); // สีเขียวสดใสสำหรับ Normal

  const onPressButton = () => {
    const w = parseFloat(weight);
    const h = parseFloat(height);
    if (!w || !h) return;

    const output = w / ((h / 100) * (h / 100));
    setBmi(output.toFixed(2));

    if (output < 18.5) {
      setDescription("Underweight");
      setStatusColor("#3498DB"); // ฟ้า
    } else if (output < 25) {
      setDescription("Normal");
      setStatusColor("#2ECC71"); // เขียว
    } else if (output < 30) {
      setDescription("Overweight");
      setStatusColor("#F39C12"); // ส้ม
    } else if (output < 35) {
      setDescription("Obese");
      setStatusColor("#E67E22"); // ส้มเข้ม
    } else {
      setDescription("Extremely Obese");
      setStatusColor("#E74C3C"); // แดง
    }
  };

  return (
    <View>
      {/* ช่องกรอกน้ำหนัก */}
      <View style={styles.inputCard}>
        <View style={styles.labelRow}>
          <View style={[styles.iconBadge, { backgroundColor: "#FFE0B2" }]}>
            <FontAwesome6 name="weight-scale" size={18} color="#FB8C00" iconStyle="solid" />
          </View>
          <Text style={styles.labelText}>Weight (kg.)</Text>
        </View>
        <TextInput
          style={styles.input}
          keyboardType="numeric"
          placeholder="Input your Weight ..."
          placeholderTextColor="#B0BEC5"
          value={weight}
          onChangeText={(newWeight) => setWeight(newWeight)}
        />
      </View>

      {/* ช่องกรอกส่วนสูง */}
      <View style={styles.inputCard}>
        <View style={styles.labelRow}>
          <View style={[styles.iconBadge, { backgroundColor: "#B3E5FC" }]}>
            <FontAwesome6 name="ruler-vertical" size={18} color="#039BE5" iconStyle="solid" />
          </View>
          <Text style={styles.labelText}>Height (cm.)</Text>
        </View>
        <TextInput
          style={styles.input}
          keyboardType="numeric"
          placeholder="Input your Height ..."
          placeholderTextColor="#B0BEC5"
          value={height}
          onChangeText={(newHeight) => setHeight(newHeight)}
        />
      </View>

      {/* กล่องแสดงผล BMI และเกณฑ์น้ำหนัก */}
      <View style={styles.resultRow}>
        <View style={[styles.resultCard, { marginRight: 8 }]}>
          <Text style={styles.resultTitle}>YOUR BMI</Text>
          <Text style={[styles.bmiNumber, { color: statusColor }]}>{bmi}</Text>
        </View>

        <View style={[styles.resultCard, { marginLeft: 8, backgroundColor: statusColor }]}>
          <Text style={[styles.resultTitle, { color: "#FFFFFFCC" }]}>STATUS</Text>
          <Text style={styles.statusText}>{description}</Text>
        </View>
      </View>

      {/* ปุ่มคำนวณ */}
      <TouchableOpacity style={styles.button} activeOpacity={0.8} onPress={onPressButton}>
        <FontAwesome6 name="calculator" size={20} color="white" iconStyle="solid" style={{ marginRight: 10 }} />
        <Text style={styles.buttonText}>Calculate</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  inputCard: {
    backgroundColor: "#FFFFFF",
    padding: 18,
    borderRadius: 20,
    marginBottom: 14,
    shadowColor: "#00ACC1",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  labelRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  iconBadge: {
    width: 34,
    height: 34,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
  },
  labelText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#37474F",
  },
  input: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#263238",
    backgroundColor: "#F5F9FA",
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  resultRow: {
    flexDirection: "row",
    marginVertical: 14,
  },
  resultCard: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    height: 115,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 10,
    shadowColor: "#00ACC1",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  resultTitle: {
    fontSize: 12,
    fontWeight: "bold",
    color: "#90A4AE",
    letterSpacing: 1,
    marginBottom: 6,
  },
  bmiNumber: {
    fontSize: 32,
    fontWeight: "bold",
  },
  statusText: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#FFFFFF",
    textAlign: "center",
  },
  button: {
    flexDirection: "row",
    backgroundColor: "#FF6B6B",
    paddingVertical: 18,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 6,
    shadowColor: "#FF6B6B",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 10,
    elevation: 6,
  },
  buttonText: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#FFFFFF",
  },
});