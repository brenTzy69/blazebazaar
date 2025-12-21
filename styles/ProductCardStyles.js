import { StyleSheet, Dimensions } from 'react-native';

const width = Dimensions.get('window').width / 2 - 24;

export default StyleSheet.create({
  card: {
    width,
    backgroundColor: '#15123D',
    borderRadius: 14,
    marginBottom: 16,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: 120,   // ❗ REQUIRED or image will be invisible
    backgroundColor: '#222',
  },
  info: {
    padding: 10,
  },
  title: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  price: {
    color: '#FFB800',
    marginTop: 4,
    fontWeight: '700',
  },
});
