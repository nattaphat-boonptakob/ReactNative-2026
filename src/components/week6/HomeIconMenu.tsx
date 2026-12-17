import React from "react";
import { StyleSheet, TextInput, View } from "react-native";
import { FontAwesome6 } from "@react-native-vector-icons/fontawesome6";
import MyIcon from "../week3/MyIcon";

export default function HomeIconMenu(props: any) {
  return (
    <View style={styles.card}>
      {/* ช่องค้นหา */}
      <View style={styles.searchBox}>
        <FontAwesome6 name="magnifying-glass" size={18} color="#90A4AE" iconStyle="solid" style={{ marginRight: 10 }} />
        <TextInput
          style={styles.searchInput}
          placeholder="What're you looking for?"
          placeholderTextColor="#90A4AE"
          value={props.search}
          onChangeText={props.setSearch}
        />
      </View>

      {/* แถวไอคอนบน */}
      <View style={styles.iconRow}>
        <MyIcon title="Hotel" name="hotel" size={26} color="#FF7043" />
        <MyIcon title="Tour" name="map-location-dot" size={26} color="#FF7043" />
        <MyIcon title="Car" name="car" size={26} color="#FF7043" />
        <MyIcon title="Flight" name="plane" size={26} color="#FF7043" />
      </View>

      {/* แถวไอคอนล่าง */}
      <View style={styles.iconRow}>
        <MyIcon title="Cruise" name="ship" size={26} color="#FF7043" />
        <MyIcon title="Food" name="utensils" size={26} color="#FF7043" />
        <MyIcon title="Event" name="star" size={26} color="#FF7043" />
        <MyIcon title="More" name="ellipsis" size={26} color="#FF7043" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginHorizontal: 20,
    marginTop: -45,
    padding: 18,
    borderRadius: 20,
    backgroundColor: "#FFFFFF",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  searchBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F1F5F9",
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: "#263238",
  },
  iconRow: {
    flexDirection: "row",
    marginTop: 14,
    justifyContent: "space-around",
  },
});