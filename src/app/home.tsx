import React, { useState } from "react";
import { RefreshControl, ScrollView, View } from "react-native";
import Cover from "@/components/week6/Cover";
import HomeIconMenu from "@/components/week6/HomeIconMenu";
import Tour from "@/components/week6/Tour";
import TourFlatList from "@/components/week6/TourFlatList";
import Event from "@/components/week6/Event";

export default function Home() {
  const [search, setSearch] = useState("");
  const [refreshing, setRefreshing] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  const onRefresh = () => {
    setRefreshing(true);
    setRefreshKey((prev) => prev + 1);
    setTimeout(() => setRefreshing(false), 800);
  };

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: "#F8F9FA" }}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={["#FF7043"]} />
      }
    >
      <View style={{ flex: 1, paddingBottom: 30 }}>
        <Cover />
        <HomeIconMenu search={search} setSearch={setSearch} />
        <Tour style={{ marginHorizontal: 20, marginTop: 22 }} />
        <TourFlatList
          style={{ marginHorizontal: 20, marginTop: 22 }}
          search={search}
          refreshKey={refreshKey}
        />
        <Event
          style={{ marginHorizontal: 20, marginTop: 22 }}
          search={search}
          refreshKey={refreshKey}
        />
      </View>
    </ScrollView>
  );
}   