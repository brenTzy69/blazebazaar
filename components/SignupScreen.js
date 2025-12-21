import React, { useState } from 'react';
import { View, Text, TextInput, Image, TouchableOpacity } from 'react-native';
import styles from '../styles/SignupStyles';
import { Ionicons } from '@expo/vector-icons';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../firebase/firebaseConfig';
import { doc, setDoc } from 'firebase/firestore';
import { db } from '../firebase/firebaseConfig';
import { Alert } from 'react-native';



export default function SignUpScreen({ navigation }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');

  // ✅ ADDED: Firebase signup handler
  const handleSignUp = async () => {
  if (password !== confirm) {
    Alert.alert("Error", "Passwords do not match");
    return;
  }

  try {
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );

    const user = userCredential.user;

    // create Firestore profile
    await setDoc(doc(db, "users", user.uid), {
      name: name,
      email: email,
      avatar: null,
      createdAt: new Date()
    });

    navigation.replace("Home");
  } catch (error) {
    Alert.alert("Signup Error", error.message);
  }
};

  return (
    <View style={styles.container}>

      <View style={styles.headerContainer}>
        <Image 
          source={require('../assets/images/Logo.png')}
          style={{ width: 110, height: 110, resizeMode: 'contain' }}
        />
        <Image 
          source={require('../assets/images/BlazeText.png')}
          style={{ width: 260, height: 70, resizeMode: 'contain' }}
        />
      </View>

      <Text style={styles.title}>Create an account</Text>

      <View style={styles.inputContainer}>
        <Ionicons name="person" size={22} color="#FFB800" style={styles.icon} />
        <TextInput
          placeholder="Name"
          placeholderTextColor="#ccc"
          value={name}
          onChangeText={setName}
          style={styles.input}
        />
      </View>

      <View style={styles.inputContainer}>
        <Ionicons name="mail" size={22} color="#FFB800" style={styles.icon} />
        <TextInput
          style={styles.input}
          placeholder="Email"
          placeholderTextColor="#ccc"
          value={email}
          onChangeText={setEmail}
        />
      </View>

      <View style={styles.inputContainer}>
        <Ionicons name="lock-closed" size={22} color="#FFB800" style={styles.icon} />
        <TextInput
          placeholder="Password"
          placeholderTextColor="#ccc"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
          style={styles.input}
        />
      </View>

      <View style={styles.inputContainer}>
        <Ionicons name="lock-closed" size={22} color="#FFB800" style={styles.icon} />
        <TextInput
          placeholder="Confirm Password"
          placeholderTextColor="#ccc"
          secureTextEntry
          value={confirm}
          onChangeText={setConfirm}
          style={styles.input}
        />
      </View>

      {/* ✅ UPDATED: connect button to Firebase */}
      <TouchableOpacity style={styles.loginButton} onPress={handleSignUp}>
        <Text style={styles.loginButtonText}>SIGN UP</Text>
      </TouchableOpacity>

      <View style={styles.signupContainer}>
        <Text style={styles.signupText}>Already have an account? </Text>
        <TouchableOpacity onPress={() => navigation.navigate('Login')}>
          <Text style={styles.signupLink}>Login</Text>
        </TouchableOpacity>
      </View>

    </View>
  );
}
