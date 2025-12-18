import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import styles from '../styles/SearchStyles';
import ProductCard from './ProductCard';

export default function SearchScreen({ navigation }) {

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Title */}
      <Text style={styles.title}>Search</Text>

      {/* Search Bar */}
      <View style={styles.searchBar}>
        <Text style={styles.searchPlaceholder}>Search your item...</Text>
      </View>

      {/* Most Viewed */}
      <Text style={styles.sectionTitle}>Most Viewed</Text>
      <View style={styles.grid}>
        <ProductCard navigation={navigation} />
        <ProductCard navigation={navigation} />
        <ProductCard navigation={navigation} />
      </View>

      {/* Recommended */}
      <Text style={styles.sectionTitle}>Recommended</Text>
      <View style={styles.grid}>
        <ProductCard navigation={navigation} />
        <ProductCard navigation={navigation} />
        <ProductCard navigation={navigation} />
      </View>
    </ScrollView>
  );
}
