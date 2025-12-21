import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Image,
  SafeAreaView,
  Alert,
} from 'react-native';

import * as ImagePicker from 'expo-image-picker';
import { Ionicons } from '@expo/vector-icons';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db } from '../firebase/firebaseConfig';
import styles from '../styles/ListingStyles';

export default function ListingScreen({ navigation }) {
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('');
  const [condition, setCondition] = useState('');
  const [location, setLocation] = useState(
    'USTP - Bldg 9 CITC'
  );
  const [image, setImage] = useState(null);

  // 📸 Pick image (SAFE + WORKING)
  const pickImage = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      Alert.alert('Permission required', 'Allow access to photos');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 0.7,
    });

    if (!result.canceled && result.assets && result.assets.length > 0) {
      setImage(result.assets[0].uri);
    }
  };

  // 🚀 Publish listing (SAFE)
  const publishListing = async () => {
    const user = auth.currentUser;
    if (!user) return;

    if (!title || !price || !category || !condition) {
      Alert.alert('Missing info', 'Please fill in all required fields');
      return;
    }

    await addDoc(collection(db, 'listings'), {
      title,
      price,
      category,
      condition,
      location,
      image: image || '', // ✅ NEVER undefined
      userId: user.uid,
      createdAt: serverTimestamp(),
    });

    navigation.goBack();
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#0B0433' }}>
      <ScrollView
        style={styles.container}
        showsVerticalScrollIndicator={false}
      >
        {/* 🔝 Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>New listing</Text>
          <TouchableOpacity onPress={publishListing}>
            <Text style={styles.publish}>Publish</Text>
          </TouchableOpacity>
        </View>

        {/* 📸 Image Picker */}
        <TouchableOpacity style={styles.photoBox} onPress={pickImage}>
          {image ? (
            <Image
              source={{ uri: image }}
              style={styles.photoPreview}
              resizeMode="cover"
            />
          ) : (
            <View style={{ alignItems: 'center' }}>
              <Ionicons name="images-outline" size={36} color="#FFB800" />
              <Text style={styles.addPhotoText}>Add photo</Text>
            </View>
          )}
        </TouchableOpacity>

        {/* 📝 Inputs */}
        <TextInput
          style={styles.input}
          placeholder="Title"
          placeholderTextColor="#aaa"
          value={title}
          onChangeText={setTitle}
        />

        <TextInput
          style={styles.input}
          placeholder="Price"
          placeholderTextColor="#aaa"
          keyboardType="numeric"
          value={price}
          onChangeText={setPrice}
        />

        {/* Category */}
        <TouchableOpacity
          style={styles.input}
          onPress={() =>
            setCategory(
              category === 'Books'
                ? 'Electronics'
                : category === 'Electronics'
                ? 'Pens'
                : 'Books'
            )
          }
        >
          <Text style={{ color: category ? '#fff' : '#aaa' }}>
            {category || 'Category'}
          </Text>
        </TouchableOpacity>

        {/* Condition */}
        <TouchableOpacity
          style={styles.input}
          onPress={() =>
            setCondition(
              condition === 'New'
                ? 'Used - like new'
                : condition === 'Used - like new'
                ? 'Used - good'
                : condition === 'Used - good'
                ? 'Used - fair'
                : 'New'
            )
          }
        >
          <Text style={{ color: condition ? '#fff' : '#aaa' }}>
            {condition || 'Condition'}
          </Text>
        </TouchableOpacity>

        {/* Location */}
        <TextInput
          style={styles.input}
          value={location}
          onChangeText={setLocation}
          placeholder="Location"
          placeholderTextColor="#aaa"
        />
      </ScrollView>
    </SafeAreaView>
  );
}
