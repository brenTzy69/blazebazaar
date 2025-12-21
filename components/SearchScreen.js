import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TextInput,
} from 'react-native';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../firebase/firebaseConfig';
import styles from '../styles/SearchStyles';
import ProductCard from './ProductCard';

export default function SearchScreen({ navigation }) {
  const [listings, setListings] = useState([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    const fetchListings = async () => {
      const snap = await getDocs(collection(db, 'listings'));
      setListings(snap.docs.map(d => ({ id: d.id, ...d.data() })));
    };

    fetchListings();
  }, []);

  // 🔍 FILTER LOGIC
  const filteredListings = listings.filter(item =>
    item?.title?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      
      {/* 🔎 TITLE */}
      <Text style={styles.title}>Search</Text>

      {/* 🔎 SEARCH INPUT */}
      <View style={styles.searchBar}>
        <TextInput
          placeholder="Search products..."
          placeholderTextColor="#aaa"
          style={styles.searchInput}
          value={search}
          onChangeText={setSearch}
        />
      </View>

      {/* 🧠 SUGGESTIONS / RESULTS */}
      <View style={styles.grid}>
        {(search ? filteredListings : listings).map(item => (
          <ProductCard
            key={item.id}
            item={item}
            onPress={() => navigation.navigate('Product', { item })}
          />
        ))}
      </View>

      {/* ❌ NO RESULTS */}
      {search.length > 0 && filteredListings.length === 0 && (
        <Text style={{ color: '#aaa', textAlign: 'center', marginTop: 40 }}>
          No products found
        </Text>
      )}
    </ScrollView>
  );
}
