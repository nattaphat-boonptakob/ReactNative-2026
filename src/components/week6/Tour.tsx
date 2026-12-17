import React from "react";
import { Image, ScrollView, Text, View } from "react-native";

export default function Tour(props: any) {
  const dummyTours = [1, 2, 3];

  return (
    <View style={props.style}>
      <Text style={{ fontSize: 20, fontWeight: "bold", color: "#1E293B" }}>Tour</Text>
      <Text style={{ color: "#64748B", marginTop: 2 }}>Let find out what most interesting things</Text>

      <ScrollView horizontal={true} showsHorizontalScrollIndicator={false} style={{ marginTop: 14 }}>
        <View style={{ flexDirection: "row" }}>
          {dummyTours.map((num) => (
            <View key={num} style={{ marginRight: 12 }}>
              <Image
                style={{ width: 200, height: 140, borderRadius: 14 }}
                source={{ uri: "https://raw.githubusercontent.com/arc6828/myreactnative/master/assets/all/trip-1.jpg" }}
              />
              <View
                style={{
                  marginTop: -34,
                  height: 34,
                  width: 200,
                  paddingHorizontal: 12,
                  justifyContent: "center",
                  backgroundColor: "rgba(0, 0, 0, 0.55)",
                  borderBottomLeftRadius: 14,
                  borderBottomRightRadius: 14,
                }}
              >
                <Text style={{ fontSize: 16, fontWeight: "600", color: "white" }}>Tour in Somewhere</Text>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}