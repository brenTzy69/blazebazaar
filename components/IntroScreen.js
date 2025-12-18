import React from 'react';
import { View, Image, ScrollView } from 'react-native';
import { Button } from 'react-native-paper';
import styles from '../styles/IntroStyles';

export default function IntroScreen({ navigation }) {
  return (
    <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
      <View style={styles.container}>

        
        <View style={[styles.headerContainer, { alignItems: 'center', marginBottom: 40 }]}>
          <Image
            source={require('../assets/images/Logo.png')}
            style={{ width: 110, height: 110, resizeMode: 'contain' }}
          />
          <Image
            source={require('../assets/images/BlazeText.png')}
            style={{ width: 260, height: 70, resizeMode: 'contain', marginBottom: 200, marginTop: 10 }}
          />
        </View>

        
        <Button
          mode="contained"
          onPress={() => navigation.navigate("Login")}
          style={styles.loginButton}
          
        >
          Login
        </Button>

        
        <Button
          mode="outlined"
          onPress={() => navigation.navigate("SignUp")}
          style={styles.signUpButton}  
         
        >
          Sign Up
        </Button>

      </View>
    </ScrollView>
  );
}
