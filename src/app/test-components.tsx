import React from 'react';
import { Alert, Button, Image, ScrollView, Text, TextInput, View } from 'react-native';

export default function TestComponent() {
  return (
    <ScrollView style={{ margin: 20 }}>
      <TextInput
        keyboardType="email-address"
        autoCapitalize="none"
        autoCorrect={false}
        maxLength={30}
        multiline={false}
        placeholder="Please enter your email"
        returnKeyType="next"
        onChangeText={(text) => {}}
        defaultValue="Default text"
      />
      <Button
        title="Press me"
        onPress={() => Alert.alert("Simple Button pressed")}
        color="#665544"
      />
      <Text> Hello World </Text>
      <Image
        style={{ width: 100, height: 100 }}
        source={{ uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS9gA3UrIqULlf5C533N0mhpctKhl4xqdXCQnVXXm3qMgfNEnwN8TOfbM0&s=10' }}
        
      />


      <View style={{ height: 50, width: 50, borderRadius: 50/2, backgroundColor: 'red', justifyContent: 'center', alignItems: 'center' }}>
    <Text style={{ fontSize: 30, color : "white" }}>หัวใจ</Text>
</View>




    </ScrollView>
  );
}