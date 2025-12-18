import { StyleSheet, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - 60) / 2;

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0B0433',
    paddingHorizontal: 20,
  },

  /* Header */
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 50,
    marginBottom: 20,
  },
  logoText: {
    width: 140,
    height: 40,
    resizeMode: 'contain',
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#444',
  },

  /* Search */
  searchBar: {
    backgroundColor: '#1C1C3A',
    borderRadius: 12,
    padding: 14,
    marginBottom: 20,
  },
  searchPlaceholder: {
    color: '#999',
  },

  /* Categories */
  categoryRow: {
    marginBottom: 20,
  },
  category: {
    paddingVertical: 8,
    paddingHorizontal: 18,
    borderRadius: 20,
    backgroundColor: '#1C1C3A',
    color: '#fff',
    marginRight: 10,
    fontSize: 13,
  },
  activeCategory: {
    backgroundColor: '#2F80ED',
  },

  /* Section */
  sectionTitle: {
    color: '#FFB800',
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 15,
  },

  /* Grid */
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },

  /* Card */
  card: {
    backgroundColor: '#FFFFFF',
    width: CARD_WIDTH,
    borderRadius: 16,
    padding: 12,
    marginBottom: 20,
  },
  priceTag: {
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: '#FFE8D6',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
    zIndex: 1,
  },
  priceText: {
    fontSize: 12,
    fontWeight: '600',
  },
  productImage: {
    width: '100%',
    height: 90,
    resizeMode: 'contain',
    marginBottom: 10,
  },
  productName: {
    fontWeight: '700',
    fontSize: 14,
    color: '#E53935',
  },
  productSeller: {
    fontSize: 12,
    color: '#888',
  },
  rating: {
    fontSize: 12,
    marginTop: 4,
    color: '#000',
  },
});
