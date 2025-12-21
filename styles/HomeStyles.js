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

  avatarWrapper: {
    width: 38,
    height: 38,
    borderRadius: 19,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: '#FFB800',
  },

  avatarImage: {
    width: '100%',
    height: '100%',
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
});
