import React from 'react';
import { Button, Text, View } from 'react-native';

export default function Section8() {
  return (
    <View
      style={{
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 20,
        borderTopWidth: 1,
        borderColor: '#ccc',
      }}
    >
      <View>
        <Text style={{ color: 'gray' }}>Price</Text>
        <Text style={{ fontSize: 20, color: '#e5634d', fontWeight: 'bold' }}>$399.99</Text>
        <Text style={{ color: 'gray' }}>AVG/Night</Text>
      </View>
      <View>
        <Button title="Book Now" color="#e5634d" />
      </View>
    </View>
  );
}