import React, { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { FontAwesome6 } from "@react-native-vector-icons/fontawesome6";

export default function Heartbeat() {
  const [count, setCount] = useState(0);

  return (
    <View style={styles.card}>
      <TouchableOpacity
        style={styles.heartButton}
        activeOpacity={0.7}
        onPress={() => setCount(count + 1)}
      >
        <FontAwesome6 name="heart" size={32} color="#FF4D6D" iconStyle="solid" />
      </TouchableOpacity>

      <View style={styles.infoBox}>
        <Text style={styles.label}>Heartbeats</Text>
        <Text style={styles.countText}>{count}</Text>
      </View>

      <TouchableOpacity style={styles.resetButton} onPress={() => setCount(0)}>
        <FontAwesome6 name="rotate-right" size={16} color="#94A3B8" iconStyle="solid" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 16,
    marginTop: 20,
    alignItems: "center",
    justifyContent: "space-between",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
  },
  heartButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "#FFF0F3",
    justifyContent: "center",
    alignItems: "center",
  },
  infoBox: {
    flex: 1,
    alignItems: "center",
  },
  label: {
    fontSize: 13,
    fontWeight: "600",
    color: "#94A3B8",
  },
  countText: {
    fontSize: 34,
    fontWeight: "bold",
    color: "#1E293B",
  },
  resetButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#F1F5F9",
    justifyContent: "center",
    alignItems: "center",
  },
});