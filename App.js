import * as React from 'react';
import { Provider as PaperProvider } from 'react-native-paper';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import IntroScreen from './components/IntroScreen';
import LoginScreen from './components/LoginScreen';
import SignUpScreen from './components/SignupScreen';
import HomeScreen from './components/HomeScreen';
import WelcomeScreen from './components/WelcomeScreen';
import ProfileScreen from './components/ProfileScreen';
import SearchScreen from './components/SearchScreen';
import ProductScreen from './components/ProductScreen';
import SellScreen from './components/SellScreen';
import ListingScreen from './components/ListingScreen';
import MessageScreen from './components/MessageScreen';
const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <PaperProvider>
      <NavigationContainer>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="Intro" component={IntroScreen} />
          <Stack.Screen name="Login" component={LoginScreen} />
          <Stack.Screen name="SignUp" component={SignUpScreen} />
          <Stack.Screen name="Welcome" component={WelcomeScreen} />
          <Stack.Screen name="Home" component={HomeScreen} />
          <Stack.Screen name="Search" component={SearchScreen} />
          <Stack.Screen name="Profile" component={ProfileScreen} />
          <Stack.Screen name="Product" component={ProductScreen} />
          <Stack.Screen name="Sell" component={SellScreen} />
          <Stack.Screen name="Listing" component={ListingScreen} />
          <Stack.Screen name="Message" component={MessageScreen} />







        </Stack.Navigator>
      </NavigationContainer>
    </PaperProvider>
  );
}
