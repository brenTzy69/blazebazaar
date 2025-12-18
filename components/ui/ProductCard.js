import React from 'react';
import { View, Text, Image } from 'react-native';
import styles from '../styles/HomeStyles';

export default function ProductCard() {
  return (
    <View style={styles.card}>
      <View style={styles.priceTag}>
        <Text style={styles.priceText}>$5</Text>
      </View>

      <Image
        source={require('../assets/images/logo.png')}
        style={styles.productImage}
      />

      <Text style={styles.productName}>Chocolate</Text>
      <Text style={styles.productSeller}>Dunkin’s</Text>

      <Text style={styles.rating}>⭐ 4.9</Text>
    </View>
  );
}
