import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#070044',
    paddingHorizontal: 30,
  },

  headerContainer: {
    alignItems: 'center',
    marginTop: 80,
    marginBottom: 40,
  },

  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFB800',
    marginBottom: 10,
    marginHorizontal: 50,
  },

  inputContainer: {
  flexDirection: 'row',
  alignItems: 'center',
  borderBottomColor: '#444',
  borderBottomWidth: 1,
  marginBottom: 25,

  
  marginHorizontal: 15,

  paddingHorizontal: 5,
},


  icon: {
    marginRight: 10,
  },

  input: {
    flex: 1,
    color: '#fff',
    fontSize: 18,
    paddingVertical: 10,
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 25,
  },

  rememberContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  rememberText: {
    color: '#fff',
    marginLeft: 8,
     marginHorizontal: 15,
    
  
  },

  forgotText: {
    color: '#ccc',
  },

  loginButton: {
    backgroundColor: '#FFB800',
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
     marginHorizontal: 20
  },

  loginButtonText: {
    fontSize: 20,
    fontWeight: 'bold',
  },

  signupContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 30,
  },

  signupText: {
    color: '#ccc',
  },

  signupLink: {
    color: '#FFB800',
    fontWeight: 'bold',
  },
});
