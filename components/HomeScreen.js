import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { collection, getDocs, query, orderBy } from 'firebase/firestore';
import { Image } from 'react-native';
import { auth } from '../firebase/firebaseConfig';
import { doc, getDoc } from 'firebase/firestore';

import styles from '../styles/HomeStyles';
import ProductCard from './ProductCard';
import { db } from '../firebase/firebaseConfig';

export default function HomeScreen({ navigation }) {
 const [avatar, setAvatar] = useState(null);

useEffect(() => {
  const loadAvatar = async () => {
    const user = auth.currentUser;
    if (!user) return;

    const snap = await getDoc(doc(db, 'users', user.uid));
    if (snap.exists()) {
      setAvatar(snap.data().avatar || null);
    }
  };

  loadAvatar();
}, []);

  const [listings, setListings] = useState([]);

  useEffect(() => {
    const fetchListings = async () => {
      const q = query(
        collection(db, 'listings'),
        orderBy('createdAt', 'desc')
      );

      const snapshot = await getDocs(q);
      setListings(
        snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data(),
        }))
      
    );
    };

    fetchListings();
  }, []);

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      
      {/* Header */}
      <View style={styles.header}>
        <Image
          source={require('../assets/images/BlazeText.png')}
          style={styles.logoText}
        />

        <TouchableOpacity onPress={() => navigation.navigate('Profile')}>
  <View style={styles.avatarWrapper}>
    <Image
      source={
        avatar
          ? { uri: avatar }
          : require('../assets/images/Logo.png')
      }
      style={styles.avatarImage}
    />
  </View>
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

      {/* 🔥 Product Grid (REAL DATA) */}
      <View style={styles.grid}>
        {listings.map(item => (
          <ProductCard
            key={item.id}
            item={item}
            onPress={() => navigation.navigate('Product', { item })}
          />
        ))}
      </View>
    </ScrollView>
  );
}
