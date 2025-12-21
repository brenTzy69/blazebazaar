import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { auth } from '../firebase/firebaseConfig';
import { db } from '../firebase/firebaseConfig';
import { doc, getDoc, updateDoc } from 'firebase/firestore';
import styles from '../styles/ProfileStyles';

export default function ProfileScreen({ navigation }) {
  const [name, setName] = useState('');
  const [avatar, setAvatar] = useState(null);

  // 🔽 Load profile from Firestore
  useEffect(() => {
    const loadProfile = async () => {
      const user = auth.currentUser;
      if (!user) return;

      const docRef = doc(db, 'users', user.uid);
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        setName(docSnap.data().name);
        setAvatar(docSnap.data().avatar || null);
      }
    };

    loadProfile();
  }, []);

  // 🔽 Pick avatar from gallery
  const pickAvatar = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      alert('Permission required to access gallery');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.7,
    });

    if (!result.canceled) {
      const imageUri = result.assets[0].uri;
      setAvatar(imageUri);

      const user = auth.currentUser;
      if (!user) return;

      await updateDoc(doc(db, 'users', user.uid), {
        avatar: imageUri,
      });
    }
  };


  
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      
      {/* 🔍 Search bar */}
      <TouchableOpacity
        style={styles.searchBar}
        onPress={() => navigation.navigate('Search')}
      >
        <Text style={styles.searchPlaceholder}>Search</Text>
      </TouchableOpacity>

      {/* 👤 Avatar */}
<View style={styles.profileHeader}>

  <TouchableOpacity onPress={pickAvatar}>
    <Image
      source={
        avatar
          ? { uri: avatar }
          : require('../assets/images/Logo.png')
      }
      style={styles.avatar}
    />
  </TouchableOpacity>

  <TouchableOpacity onPress={pickAvatar}>
    <Text style={styles.changeAvatar}>Change avatar</Text>
  </TouchableOpacity>

  <View style={styles.nameContainer}>
    <Text style={styles.nameText}>{name}</Text>
  </View>

</View>


      {/* 📋 Menu */}
      <View style={styles.menu}>

  {/* SELL BUTTON (replaces Location) */}
  <TouchableOpacity
    style={styles.menuItem}
    onPress={() => navigation.navigate('Sell')}
  >
    <Text style={styles.menuText}>Sell</Text>
  </TouchableOpacity>

  <TouchableOpacity style={styles.menuItem}>
    <Text style={styles.menuText}>Share</Text>
  </TouchableOpacity>

  <TouchableOpacity style={styles.menuItem}>
    <Text style={styles.menuText}>Mark as sold</Text>
  </TouchableOpacity>

  <TouchableOpacity style={styles.menuItem}>
    <Text style={styles.menuText}>Settings</Text>
  </TouchableOpacity>

  <TouchableOpacity style={styles.menuItem}>
    <Text style={styles.menuText}>Get Help on Marketplace</Text>
  </TouchableOpacity>

</View>

    </ScrollView>
  );
}
