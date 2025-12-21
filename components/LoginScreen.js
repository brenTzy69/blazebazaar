import React, { useState } from 'react';
import { View, Text, TextInput, Image, TouchableOpacity, ScrollView } from 'react-native';
import styles from '../styles/LoginStyles';
import { Ionicons } from '@expo/vector-icons';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../firebase/firebaseConfig';


export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

const handleLogin = async () => {
  try {
    await signInWithEmailAndPassword(auth, email, password);
    navigation.replace('Welcome');
  } catch (error) {
    alert('Invalid login credentials');
  }
};



  return (
    <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
      <View style={styles.container}>

        
        <View style={styles.headerContainer}>
          <Image
            source={require('../assets/images/Logo.png')}
            style={{ width: 110, height: 110, resizeMode: 'contain' }}
          />
          <Image
            source={require('../assets/images/BlazeText.png')}
            style={{ width: 260, height: 70, resizeMode: 'contain', marginTop: 10 }}
          />
        </View>

        
        <View style={styles.inputContainer}>
          <Ionicons name="mail" size={22} color="#FFB800" style={styles.icon} />
          <TextInput
            placeholder="Email"
            placeholderTextColor="#ccc"
            value={email}
            onChangeText={setEmail}
            style={styles.input}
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

        
        <View style={styles.row}>
          <View style={styles.rememberContainer}>
            <View style={{ width: 18, height: 18, borderWidth: 2, borderColor: '#fff' }} />
            <Text style={styles.rememberText}> Remember me</Text>
          </View>

          <TouchableOpacity>
            <Text style={styles.forgotText}>Forgot password?</Text>
          </TouchableOpacity>
        </View>

        
        <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
  <Text style={styles.loginButtonText}>LOGIN</Text>
</TouchableOpacity>



        
        <View style={styles.signupContainer}>
         <Text style={styles.signupText}>Don't have an account?</Text>
          <TouchableOpacity onPress={() => navigation.navigate('SignUp')}>
            <Text style={styles.signupLink}>Sign Up</Text>
          </TouchableOpacity>
        </View>

      </View>
    </ScrollView>
  );
}
