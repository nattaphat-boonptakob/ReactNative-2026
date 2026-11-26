import React from 'react';
import { View } from 'react-native';
import MyIcon from './MyIcon';

export default function Section5() {
  return (
    <View
      style={{
        flexDirection: 'row',
        marginHorizontal: 20,
        paddingVertical: 15,
        borderBottomWidth: 1,
        borderColor: '#ccc',
      }}
    >
      <MyIcon title="wifi" name="wifi" size={24} color="#4A90E2" />
      <MyIcon title="coffee" name="coffee" size={24} color="#4A90E2" />
      <MyIcon title="bath" name="bath" size={24} color="#4A90E2" />
      <MyIcon title="car" name="car" size={24} color="#4A90E2" />
      <MyIcon title="paw" name="paw" size={24} color="#4A90E2" />
    </View>
  );
}