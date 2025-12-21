import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0B0433',
    paddingHorizontal: 20,
  },

  nameContainer: {
  marginTop: 14,
  paddingHorizontal: 22,
  paddingVertical: 8,
  borderRadius: 20,
  borderWidth: 1.5,
  borderColor: '#FFB800',
  backgroundColor: 'rgba(255, 184, 0, 0.08)',
  alignSelf: 'center',
},

nameText: {
  fontSize: 18,
  fontWeight: '600',
  color: '#FFB800',
  letterSpacing: 0.5,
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


profileHeader: {
  alignItems: 'center',
  marginBottom: 40,
},


avatar: {
  width: 120,
  height: 120,
  borderRadius: 60,
  borderWidth: 3,
  borderColor: '#FFB800',
  marginBottom: 8,
},

changeAvatar: {
  marginTop: 6,
  marginBottom: 12,
  fontSize: 14,
  color: '#FFB800',
  textDecorationLine: 'underline',
},



});

