import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0B0433',
  },

  backButton: {
    position: 'absolute',
    top: 50,
    left: 20,
    zIndex: 10,
  },
  backText: {
    color: '#FFFFFF',
    fontSize: 26,
  },

  image: {
    width: '100%',
    height: 280,
    resizeMode: 'contain',
    marginTop: 80,
  },

  /* White panel now starts BELOW image */
  infoCard: {
    backgroundColor: '#FFFFFF',
    padding: 24,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    minHeight: 500, // ensures it reaches bottom
  },

  price: {
    color: '#FFB800',
    fontSize: 22,
    fontWeight: '800',
    marginBottom: 6,
  },

  name: {
    color: '#000000',
    fontSize: 20,
    fontWeight: '700',
  },

  seller: {
    color: '#666666',
    fontSize: 14,
    marginVertical: 4,
  },

  rating: {
    color: '#000000',
    fontSize: 14,
    marginBottom: 14,
  },

  description: {
    color: '#444444',
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 30,
  },

  button: {
    backgroundColor: '#FFB800',
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: 'center',
  },

  buttonText: {
    fontWeight: '700',
    fontSize: 16,
  },
});
