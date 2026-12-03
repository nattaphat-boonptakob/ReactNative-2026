import React from 'react';
import { View } from 'react-native';

export default function Extra2() {
  return (
    <View style={{ flex: 1, flexDirection: 'row' }}>
      {/* แถบซ้ายสุด: สีเหลืองอ่อน */}
      <View style={{ flex: 1, backgroundColor: '#FFEBB6' }} />

      {/* ฝั่งขวา: แบ่งแนวตั้งบน-ล่าง */}
      <View style={{ flex: 3, flexDirection: 'column' }}>
        {/* บนขวา: สีเขียว */}
        <View style={{ flex: 1, backgroundColor: '#8BD7B1' }} />

        {/* ล่างขวา: แบ่งแนวนอนซ้าย-ขวา */}
        <View style={{ flex: 2, flexDirection: 'row' }}>
          {/* แถบกลางแนวตั้ง: สีแดง */}
          <View style={{ flex: 1, backgroundColor: '#FE706E' }} />

          {/* ขวาสุด: แบ่งแนวตั้งบน-ล่าง */}
          <View style={{ flex: 2, flexDirection: 'column' }}>
            <View style={{ flex: 1, backgroundColor: '#FFCB65' }} />
            <View style={{ flex: 1, backgroundColor: '#FE706E' }} />
          </View>
        </View>
      </View>
    </View>
  );
}