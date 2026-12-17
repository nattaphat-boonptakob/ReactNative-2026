import React, { useEffect, useState } from "react";
import { ActivityIndicator, Alert, FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Event(props: any) {
  const [onlineEvents, setOnlineEvents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const loadOnlineEvents = async () => {
    setLoading(true);
    try {
      let text = await fetch(
        "https://raw.githubusercontent.com/arc6828/myreactnative/master/assets/json/events.json"
      );
      let data = await text.json();
      setOnlineEvents(data);
    } catch (error) {
      console.log("ERROR : ", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOnlineEvents();
  }, [props.refreshKey]);

  const filteredEvents = onlineEvents.filter((item) =>
    item.title.toLowerCase().includes((props.search || "").toLowerCase()) ||
    item.place.toLowerCase().includes((props.search || "").toLowerCase())
  );

  return (
    <View style={props.style}>
      <Text style={{ fontSize: 20, fontWeight: "bold", color: "#1E293B" }}>Up Coming Events</Text>
      <Text style={{ color: "#64748B", marginTop: 2 }}>What's the Worst That Could Happend</Text>

      {loading ? (
        <ActivityIndicator size="large" color="#FF7043" style={{ marginVertical: 30 }} />
      ) : (
        <FlatList
          horizontal={true}
          showsHorizontalScrollIndicator={false}
          style={{ marginTop: 14 }}
          contentContainerStyle={{ paddingBottom: 10 }}
          data={filteredEvents}
          keyExtractor={(item: any) => item.id}
          ListEmptyComponent={
            <Text style={{ color: "#94A3B8", paddingVertical: 20 }}>ไม่พบอีเวนต์ที่ค้นหา</Text>
          }
          renderItem={({ item }: any) => (
            <TouchableOpacity
              activeOpacity={0.85}
              style={styles.card}
              onPress={() => Alert.alert(item.title, `วันเวลา: ${item.datetime}\nสถานที่: ${item.place}`)}
            >
              <Image style={styles.image} source={{ uri: item.uri }} />
              <View style={styles.infoRow}>
                <View style={styles.dateBox}>
                  <Text style={styles.monthText}>{item.month}</Text>
                  <Text style={styles.dateText}>{item.date}</Text>
                </View>
                <View style={styles.detailBox}>
                  <Text style={styles.titleText} numberOfLines={1}>{item.title}</Text>
                  <Text style={styles.subText}>{item.datetime}</Text>
                  <Text style={styles.subText}>{item.place}</Text>
                </View>
              </View>
            </TouchableOpacity>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 280,
    marginRight: 14,
    borderRadius: 14,
    backgroundColor: "#FFFFFF",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
  },
  image: {
    width: 280,
    height: 145,
    borderTopLeftRadius: 14,
    borderTopRightRadius: 14,
  },
  infoRow: {
    flexDirection: "row",
    padding: 12,
  },
  dateBox: {
    alignItems: "center",
    justifyContent: "center",
    paddingRight: 12,
    borderRightWidth: 1,
    borderRightColor: "#E2E8F0",
    minWidth: 55,
  },
  monthText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#EF4444",
  },
  dateText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#475569",
  },
  detailBox: {
    flex: 1,
    paddingLeft: 12,
  },
  titleText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#1E293B",
    marginBottom: 4,
  },
  subText: {
    fontSize: 13,
    color: "#64748B",
  },
});