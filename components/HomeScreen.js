import React from 'react';
import { View, Text, ScrollView, Image, TouchableOpacity } from 'react-native';

import styles from '../styles/HomeStyles';
import ProductCard from './ProductCard';

export default function HomeScreen({ navigation }) {

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
<View style={styles.header}>
  <Image
    source={require('../assets/images/BlazeText.png')}
    style={styles.logoText}
  />

  <TouchableOpacity onPress={() => navigation.navigate('Profile')}>
    <View style={styles.avatar} />
  </TouchableOpacity>
</View>

{/* Search bar BELOW logo */}
<TouchableOpacity
  style={styles.searchBar}
  onPress={() => navigation.navigate('Search')}
>
  <Text style={styles.searchPlaceholder}>Search</Text>
</TouchableOpacity>

        

      {/* Categories */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.categoryRow}
      >
        <Text style={[styles.category, styles.activeCategory]}>Trending</Text>
        <Text style={styles.category}>Books</Text>
        <Text style={styles.category}>Electronics</Text>
        <Text style={styles.category}>Pens</Text>
      </ScrollView>

      {/* Section Title */}
      <Text style={styles.sectionTitle}>Today’s picks</Text>

      {/* Product Grid */}
      <View style={styles.grid}>
        <ProductCard navigation={navigation} />
        <ProductCard navigation={navigation} />
        <ProductCard navigation={navigation} />
        <ProductCard navigation={navigation} />
      </View>
    </ScrollView>
  );
}
