import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import styles from '../styles/ProductCardStyles';

export default function ProductCard({ item, onPress }) {
  if (!item) return null;

  const imageSource =
    item.image && item.image.startsWith('file://')
      ? { uri: item.image }
      : require('../assets/images/Logo.png');

  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <Image
        source={imageSource}
        style={styles.image}
        resizeMode="cover"
      />

      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={1}>
          {item.title || 'Untitled'}
        </Text>
        <Text style={styles.price}>₱ {item.price || '0'}</Text>
      </View>
    </TouchableOpacity>
  );
}
