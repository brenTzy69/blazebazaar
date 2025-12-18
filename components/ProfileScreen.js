import React from 'react';
import { View, Text, Image, ScrollView, TouchableOpacity } from 'react-native';
import styles from '../styles/ProfileStyles';

export default function ProfileScreen({ navigation }) {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      
      {/* Search bar AT TOP (PDF style) */}
      <TouchableOpacity
        style={styles.searchBar}
        onPress={() => navigation.navigate('Search')}
      >
        <Text style={styles.searchPlaceholder}>Search</Text>
      </TouchableOpacity>

      {/* Header */}
      <View style={styles.header}>
        <Image
          source={require('../assets/images/Logo.png')}
          style={styles.avatar}
        />
        <Text style={styles.name}>Jed Jaryo</Text>
      </View>

      {/* Menu */}
      <View style={styles.menu}>
        <MenuItem label="Location" />
        <MenuItem label="Notification" />
        <MenuItem label="Photos" />
        <MenuItem label="Share" />
        <MenuItem label="Mark as sold" />
        <MenuItem label="Settings" />
        <MenuItem label="Get Help on Marketplace" />
      </View>

      {/* Bottom actions */}
      <View style={styles.bottomRow}>
        <Text style={styles.bottomItem}>Liked items</Text>
        <Text style={styles.bottomItem}>Sell</Text>
      </View>

    </ScrollView>
  );
}

function MenuItem({ label }) {
  return (
    <TouchableOpacity style={styles.menuItem}>
      <Text style={styles.menuText}>{label}</Text>
    </TouchableOpacity>
  );
}
