import React from "react";
import { ScrollView, Text, View } from "react-native";
import Bmi from "@/components/week5/Bmi";
import Heartbeat from "@/components/week5/Heartbeat";

export default function Health() {
  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: "#E0F7FA" }}
      contentContainerStyle={{ flexGrow: 1, justifyContent: "center", padding: 20 }}
    >
      <View>
        <View style={{ marginBottom: 20 }}>
        <Text style={{ fontSize: 28, fontWeight: "bold", color: "#00897B" }}>
          ณัฐภัทร บุญประกอบ
        </Text>
        <Text style={{ fontSize: 24, color: "#546E7A" }}>
          67122420003
        </Text>
      </View>
        <Bmi />
        <Heartbeat />
      </View>
    </ScrollView>
  );
}