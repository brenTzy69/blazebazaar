import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function MessageScreen({ route, navigation }) {
  const item = route?.params?.item;
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([]);

  // 🛡️ Safety guard
  if (!item) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: '#0B0433', justifyContent: 'center', alignItems: 'center' }}>
        <Text style={{ color: '#fff' }}>No product found</Text>
      </SafeAreaView>
    );
  }

  const sendMessage = () => {
    if (!message.trim()) return;

    setMessages(prev => [
      ...prev,
      {
        id: Date.now().toString(),
        text: message,
      },
    ]);
    setMessage('');
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#0B0433' }}>
      
      {/* 🔙 Header */}
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          padding: 16,
          borderBottomWidth: 1,
          borderBottomColor: '#1C1C3A',
        }}
      >
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={26} color="#4C8DFF" />
        </TouchableOpacity>

        <Text
          style={{
            color: '#fff',
            fontSize: 16,
            fontWeight: '600',
            marginLeft: 12,
            flex: 1,
          }}
          numberOfLines={1}
        >
          {item.title}
        </Text>
      </View>

      {/* 🏷️ Center product title */}
      <View style={{ alignItems: 'center', marginVertical: 24 }}>
        <Text style={{ color: '#fff', fontSize: 20, fontWeight: '700', textAlign: 'center' }}>
          {item.title}
        </Text>
        <Text style={{ color: '#4C8DFF', marginTop: 6 }}>
          Marketplace chats and your privacy
        </Text>
      </View>

      {/* 💬 Messages */}
      <ScrollView
        style={{ flex: 1, paddingHorizontal: 16 }}
        contentContainerStyle={{ paddingBottom: 20 }}
      >
        {messages.map(msg => (
          <View
            key={msg.id}
            style={{
              alignSelf: 'flex-end',
              backgroundColor: '#4C8DFF',
              padding: 12,
              borderRadius: 16,
              marginBottom: 10,
              maxWidth: '75%',
            }}
          >
            <Text style={{ color: '#fff' }}>{msg.text}</Text>
          </View>
        ))}
      </ScrollView>

      {/* ✍️ Input */}
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          padding: 12,
          borderTopWidth: 1,
          borderTopColor: '#1C1C3A',
        }}
      >
        <TextInput
          value={message}
          onChangeText={setMessage}
          placeholder="Aa"
          placeholderTextColor="#888"
          style={{
            flex: 1,
            backgroundColor: '#1C1C3A',
            color: '#fff',
            paddingHorizontal: 14,
            paddingVertical: 10,
            borderRadius: 20,
            marginRight: 10,
          }}
        />

        <TouchableOpacity onPress={sendMessage}>
          <Ionicons name="send" size={24} color="#4C8DFF" />
        </TouchableOpacity>
      </View>

    </SafeAreaView>
  );
}
