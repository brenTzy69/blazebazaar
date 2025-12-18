import React, { useState } from 'react';
import { View, Text, TextInput, Image, TouchableOpacity } from 'react-native';
import styles from '../styles/SignupStyles';
import { Ionicons } from '@expo/vector-icons';

export default function SignUpScreen({ navigation }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');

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

      
      <View style={styles.row}>
        <View style={styles.rememberContainer}>
          <View style={{ 
            width: 18, 
            height: 18, 
            borderWidth: 2, 
            borderColor: '#fff' 
          }} 
          />
          <Text style={styles.rememberText}> Remember me</Text>
        </View>

        <TouchableOpacity>
          <Text style={styles.forgotText}>Forgot password?</Text>
        </TouchableOpacity>
      </View>

      
      <TouchableOpacity style={styles.loginButton}>
        <Text style={styles.loginButtonText}>SIGN UP</Text>
      </TouchableOpacity>

      
      <View style={styles.signupContainer}>
        <Text style={styles.signupText}>Already have an account? </Text>
        <TouchableOpacity onPress={() => navigation.navigate('Login')}>
          <Text style={styles.signupLink}>Login Up</Text>
        </TouchableOpacity>
      </View>

    </View>
  );
}