import React from 'react';
import { View, Text, Image, TouchableWithoutFeedback } from 'react-native';

export default function WelcomeScreen({ navigation }) {
  return (
    <TouchableWithoutFeedback onPress={() => navigation.replace('Home')}>
      <View
        style={{
          flex: 1,
          backgroundColor: '#0B0433',
          justifyContent: 'center',
          alignItems: 'center',
          padding: 24,
        }}
      >
        <Image
          source={require('../assets/images/Logo.png')}
          style={{
            width: 120,
            height: 120,
            resizeMode: 'contain',
            marginBottom: 20,
          }}
        />

        <Text
          style={{
            color: '#FFFFFF',
            fontSize: 22,
            fontWeight: '600',
            marginBottom: 10,
          }}
        >
          Hey! Welcome to
        </Text>

        <Image
          source={require('../assets/images/BlazeText.png')}
          style={{
            width: 260,
            height: 70,
            resizeMode: 'contain',
            marginBottom: 16,
          }}
        />

        <Text
          style={{
            color: '#CCCCCC',
            fontSize: 14,
            textAlign: 'center',
            lineHeight: 20,
          }}
        >
          Your campus marketplace — safe, simple, student-to-student.
        </Text>

       
      </View>
    </TouchableWithoutFeedback>
  );
}
