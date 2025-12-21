import { StyleSheet, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - 60) / 2;

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0B0433',
    paddingHorizontal: 20,
    paddingTop: 60,
  },

  title: {
    color: '#FFB800',
    fontSize: 28,
    fontWeight: '800',
    marginBottom: 20,
  },



  searchPlaceholder: {
    color: '#999',
  },

  sectionTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 12,
    marginTop: 10,
  },

 searchBar: {
  backgroundColor: '#1C1C3A',
  borderRadius: 14,
  paddingHorizontal: 16,
  paddingVertical: 12,
  marginBottom: 20,
},

searchInput: {
  color: '#fff',
  fontSize: 16,
},


  grid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    marginBottom: 20,
  },
});
