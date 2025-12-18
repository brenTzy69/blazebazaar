import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0033',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
    paddingTop: 60,
  },

  logo: {
    width: 110,
    height: 110,
    resizeMode: 'contain',
    marginBottom: 15,
  },

  blazetext: {
    width: 260,
    height: 70,
    resizeMode: 'contain',
    marginBottom: 50,
  },

  loginButton: {
    width: '90%',
    height: 55,
    borderRadius: 30,
    marginBottom: 20,
    justifyContent: 'center',
  
  },

  signUpButton: {
    width: '90%',
    height: 55,
    borderRadius: 30,
    borderWidth: 1.5,
    borderColor: '#fff',
    marginTop: 8,
    justifyContent: 'center',
    
  },

  buttonLabel: {
    fontSize: 18,
    fontWeight: 'bold',
  },
});

