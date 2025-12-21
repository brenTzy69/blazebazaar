import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import styles from '../styles/SellStyles';

import { collection, query, where, getDocs } from 'firebase/firestore';
import { auth, db } from '../firebase/firebaseConfig';

export default function SellScreen({ navigation }) {
  const [activeCount, setActiveCount] = useState(0);

  useEffect(() => {
    const fetchListings = async () => {
      const user = auth.currentUser;
      if (!user) return;

      const q = query(
        collection(db, 'listings'),
        where('userId', '==', user.uid)
      );

      const snapshot = await getDocs(q);
      setActiveCount(snapshot.size);
    };

    fetchListings();
  }, []);

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Selling</Text>
      </View>

      {/* Create listing button */}
      <TouchableOpacity
        style={styles.createButton}
        onPress={() => navigation.navigate('Listing')}
      >
        <Text style={styles.createText}>+ Create listing</Text>
      </TouchableOpacity>

      {/* Overview */}
      <Text style={styles.sectionTitle}>Overview</Text>

      <View style={styles.cardRow}>
        <View style={styles.card}>
          <Text style={styles.cardNumber}>{activeCount}</Text>
          <Text style={styles.cardText}>Active listings</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardNumber}>0</Text>
          <Text style={styles.cardText}>Chats</Text>
        </View>
      </View>

      {/* Performance */}
      <Text style={styles.sectionTitle}>Performance</Text>

      <View style={styles.cardRow}>
        <View style={styles.card}>
          <Text style={styles.cardNumber}>0</Text>
          <Text style={styles.cardText}>Clicks</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardNumber}>0</Text>
          <Text style={styles.cardText}>Seller rating</Text>
        </View>
      </View>

    </ScrollView>
  );
}
