import React from 'react';
import { View, Text, Image, ScrollView, TouchableOpacity } from 'react-native';
import styles from '../styles/ProductStyles';

export default function ProductScreen({ navigation, route }) {
  const { product } = route.params;

  return (
    <View style={styles.container}>
      
      {/* Back */}
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.backText}>←</Text>
      </TouchableOpacity>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Product Image */}
        <Image
          source={require('../assets/images/Logo.png')}
          style={styles.image}
        />

        {/* White Panel */}
        <View style={styles.infoCard}>
          <Text style={styles.price}>${product.price}</Text>
          <Text style={styles.name}>{product.name}</Text>
          <Text style={styles.seller}>{product.seller}</Text>
          <Text style={styles.rating}>⭐ {product.rating}</Text>

          <Text style={styles.description}>
            {product.description}
          </Text>

          {/* Action Button */}
          <TouchableOpacity style={styles.button}>
            <Text style={styles.buttonText}>Message Seller</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

    </View>
  );
}

