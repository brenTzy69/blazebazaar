import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import styles from '../styles/HomeStyles';

export default function ProductCard({ navigation }) {
  const product = {
    name: 'Chocolate',
    price: 5,
    seller: 'Dunkin’s',
    rating: '4.9',
    description:
      'Fresh and affordable campus snack. Perfect for quick cravings.',
  };

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={() => navigation.navigate('Product', { product })}
    >
      <View style={styles.priceTag}>
        <Text style={styles.priceText}>${product.price}</Text>
      </View>

      <Image
        source={require('../assets/images/Logo.png')}
        style={styles.productImage}
      />

      <Text style={styles.productName}>{product.name}</Text>
      <Text style={styles.productSeller}>{product.seller}</Text>
      <Text style={styles.rating}>⭐ {product.rating}</Text>
    </TouchableOpacity>
  );
}
