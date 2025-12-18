import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0B0433',
    paddingHorizontal: 20,
  },

  /* Header */
  searchBar: {
  backgroundColor: '#1C1C3A',
  borderRadius: 14,
  padding: 14,
  marginTop: 60,      // pushes it down from status bar
  marginBottom: 30,
},

searchPlaceholder: {
  color: '#999',
},

header: {
  alignItems: 'center',
  marginBottom: 40,
},



  /* Menu */
  menu: {
    marginBottom: 40,
  },
  menuItem: {
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#1C1C3A',
  },
  menuText: {
    color: '#FFFFFF',
    fontSize: 15,
  },

  /* Bottom */
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 40,
  },
  bottomItem: {
    color: '#FFB800',
    fontSize: 14,
    fontWeight: '600',
  },
});
