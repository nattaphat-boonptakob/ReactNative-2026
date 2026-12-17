import React, { useEffect, useState } from "react";
import { ActivityIndicator, Alert, FlatList, Image, Text, TouchableOpacity, View } from "react-native";
import { FontAwesome6 } from "@react-native-vector-icons/fontawesome6";

export default function TourFlatList(props: any) {
  const [onlineTours, setOnlineTours] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [favorites, setFavorites] = useState<string[]>([]);

  const loadOnlineTours = async () => {
    setLoading(true);
    try {
      let text = await fetch(
        "https://raw.githubusercontent.com/arc6828/myreactnative/master/assets/json/trips.json"
      );
      let data = await text.json();
      setOnlineTours(data);
    } catch (error) {
      console.log("ERROR : ", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOnlineTours();
  }, [props.refreshKey]);

  const toggleFavorite = (id: string) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const filteredTours = onlineTours.filter((item) =>
    item.title.toLowerCase().includes((props.search || "").toLowerCase())
  );

  return (
    <View style={props.style}>
      <Text style={{ fontSize: 20, fontWeight: "bold", color: "#1E293B" }}>Tour with FlatList</Text>
      <Text style={{ color: "#64748B", marginTop: 2 }}>Let find out what most interesting things</Text>

      {loading ? (
        <ActivityIndicator size="large" color="#FF7043" style={{ marginVertical: 30 }} />
      ) : (
        <FlatList
          horizontal={true}
          showsHorizontalScrollIndicator={false}
          style={{ marginTop: 14 }}
          data={filteredTours}
          keyExtractor={(item: any) => item.id}
          ListEmptyComponent={
            <Text style={{ color: "#94A3B8", paddingVertical: 20 }}>ไม่พบทัวร์ที่ค้นหา</Text>
          }
          renderItem={({ item }: any) => {
            const isFav = favorites.includes(item.id);
            return (
              <TouchableOpacity
                activeOpacity={0.85}
                style={{ marginRight: 12 }}
                onPress={() => Alert.alert(item.title, "พร้อมออกเดินทางไปเที่ยวกันหรือยังเอ๋ย!")}
              >
                <Image
                  style={{ width: 200, height: 140, borderRadius: 14 }}
                  source={{ uri: item.uri }}
                />

                {/* ปุ่มหัวใจมุมขวาบน */}
                <TouchableOpacity
                  onPress={() => toggleFavorite(item.id)}
                  style={{
                    position: "absolute",
                    top: 10,
                    right: 10,
                    backgroundColor: "rgba(255,255,255,0.85)",
                    width: 32,
                    height: 32,
                    borderRadius: 16,
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  <FontAwesome6
                    name="heart"
                    size={16}
                    color={isFav ? "#EF4444" : "#94A3B8"}
                    iconStyle="solid"
                  />
                </TouchableOpacity>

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
                  <Text style={{ fontSize: 16, fontWeight: "600", color: "white" }} numberOfLines={1}>
                    {item.title}
                  </Text>
                </View>
              </TouchableOpacity>
            );
          }}
        />
      )}
    </View>
  );
}