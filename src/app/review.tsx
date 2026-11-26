import React from 'react';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { FontAwesome6 } from '@react-native-vector-icons/fontawesome6';

function RatingBar({ stars, percent }: { stars: number; percent: `${number}%` }) {
  return (
    <View style={styles.barRow}>
      <View style={styles.barStars}>
        {Array.from({ length: stars }).map((_, i) => (
          <FontAwesome6 key={i} name="star" size={10} color="#999" iconStyle="solid" style={{ marginHorizontal: 1 }} />
        ))}
      </View>
      <View style={styles.barTrack}>
        <View style={[styles.barFill, { width: percent }]} />
      </View>
    </View>
  );
}

function ReviewCard({
  avatar,
  name,
  date,
  title,
  comment,
}: {
  avatar: any;
  name: string;
  date: string;
  title: string;
  comment: string;
}) {
  return (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <Image source={avatar} style={styles.avatar} />
        <View style={styles.userInfo}>
          <Text style={styles.userName}>{name}</Text>
          <View style={styles.starRow}>
            <FontAwesome6 name="star" size={14} color="#f5a623" iconStyle="solid" />
            <FontAwesome6 name="star" size={14} color="#f5a623" iconStyle="solid" />
            <FontAwesome6 name="star" size={14} color="#f5a623" iconStyle="solid" />
            <FontAwesome6 name="star" size={14} color="#f5a623" iconStyle="solid" />
            <FontAwesome6 name="star" size={14} color="#f5a623" iconStyle="regular" />
          </View>
        </View>
        <Text style={styles.dateText}>{date}</Text>
      </View>

      <Text style={styles.cardTitle}>{title}</Text>
      <Text style={styles.cardBody}>{comment}</Text>
    </View>
  );
}

export default function Review() {
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.container}>
      {/* ส่วนสรุปคะแนนรีวิวด้านบน */}
      <View style={styles.summaryRow}>
        <View style={styles.scoreBox}>
          <Text style={styles.scoreNumber}>4.7</Text>
          <Text style={styles.scoreSub}>out of 5</Text>
        </View>

        <View style={styles.barsBox}>
          <RatingBar stars={5} percent="75%" />
          <RatingBar stars={4} percent="15%" />
          <RatingBar stars={3} percent="5%" />
          <RatingBar stars={2} percent="3%" />
          <RatingBar stars={1} percent="2%" />
          <Text style={styles.totalRatings}>25 Ratings</Text>
        </View>
      </View>

      {/* การ์ดรีวิวคนที่ 1 */}
      <ReviewCard
        avatar={require('@/assets/week3/profile-3.jpg')}
        name="Grigoriy Kozhukhov"
        date="Jun 2018"
        title="Nice Place"
        comment="Andaz Tokyo Toranomon Hills is one of the newest luxury hotels in Tokyo. Located in one of the uprising areas of Tokyo"
      />

      {/* การ์ดรีวิวคนที่ 2 */}
      <ReviewCard
        avatar={require('@/assets/week3/profile-4.jpg')}
        name="Ea Tipene"
        date="Jun 2018"
        title="Great for families"
        comment="Andaz Tokyo Toranomon Hills is one of the newest luxury hotels in Tokyo. Located in one of the uprising areas of Tokyo"
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#fff',
  },
  container: {
    padding: 20,
  },
  summaryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  scoreBox: {
    alignItems: 'center',
    marginRight: 20,
  },
  scoreNumber: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#e5634d',
  },
  scoreSub: {
    fontSize: 16,
    color: '#888',
  },
  barsBox: {
    flex: 1,
  },
  barRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 2,
  },
  barStars: {
    width: 65,
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginRight: 8,
  },
  barTrack: {
    flex: 1,
    height: 6,
    backgroundColor: '#e0e0e0',
    borderRadius: 3,
    overflow: 'hidden',
  },
  barFill: {
    height: '100%',
    backgroundColor: '#e5634d',
    borderRadius: 3,
  },
  totalRatings: {
    textAlign: 'right',
    marginTop: 6,
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
  },
  card: {
    backgroundColor: '#f5f5f5',
    borderRadius: 12,
    padding: 16,
    marginBottom: 15,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 12,
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#222',
    marginBottom: 4,
  },
  starRow: {
    flexDirection: 'row',
    gap: 2,
  },
  dateText: {
    fontSize: 12,
    color: '#888',
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#222',
    marginBottom: 6,
  },
  cardBody: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
});