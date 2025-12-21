import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import styles from '../styles/ProductStyles';

export default function ProductScreen({ route, navigation }) {
  const item = route?.params?.item;
  const [favorited, setFavorited] = useState(false);

  if (!item) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: '#0B0433' }}>
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <Text style={{ color: '#fff' }}>Product not found</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#0B0433' }}>
      <ScrollView showsVerticalScrollIndicator={false}>

        {/* 🔙 Back */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={24} color="#fff" />
          </TouchableOpacity>
        </View>

        {/* 🖼 Image */}
        <Image
          source={
            item.image
              ? { uri: item.image }
              : require('../assets/images/Logo.png')
          }
          style={styles.image}
        />

        {/* 📦 Info */}
        <View style={styles.content}>
          <Text style={styles.title}>{item.title}</Text>
          <Text style={styles.price}>₱ {item.price}</Text>

          <View style={styles.meta}>
            <Text style={styles.metaText}>
              Category: <Text style={styles.metaValue}>{item.category}</Text>
            </Text>
            <Text style={styles.metaText}>
              Condition:{' '}
              <Text style={styles.metaValue}>{item.condition}</Text>
            </Text>
            <Text style={styles.metaText}>
              Location:{' '}
              <Text style={styles.metaValue}>{item.location}</Text>
            </Text>
          </View>

          {/* 🔘 ACTION BUTTONS */}
          <View style={styles.actionsRow}>
            {/* ✅ MESSAGE BUTTON (FIXED) */}
            <TouchableOpacity
              style={styles.messageBtn}
              onPress={() =>
                navigation.navigate('Message', { item })
              }
            >
              <Ionicons name="chatbubble-outline" size={18} color="#0B0433" />
              <Text style={styles.messageText}>Message</Text>
            </TouchableOpacity>

            {/* ❤️ FAVORITE */}
            <TouchableOpacity
              style={[
                styles.favoriteBtn,
                favorited && styles.favoriteActive,
              ]}
              onPress={() => setFavorited(!favorited)}
            >
              <Ionicons
                name={favorited ? 'heart' : 'heart-outline'}
                size={20}
                color={favorited ? '#FF3B3B' : '#FFB800'}
              />
            </TouchableOpacity>
          </View>

          {/* 📝 Description */}
          {item.description ? (
            <>
              <Text style={styles.sectionTitle}>Description</Text>
              <Text style={styles.description}>{item.description}</Text>
            </>
          ) : null}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
