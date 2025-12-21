import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  header: {
    position: 'absolute',
    top: 50,
    left: 20,
    zIndex: 10,
  },

  image: {
    width: '100%',
    height: 320,
    resizeMode: 'cover',
    backgroundColor: '#000',
  },

  content: {
    padding: 20,
  },

  title: {
    color: '#fff',
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 6,
  },

  price: {
    color: '#FFB800',
    fontSize: 24,
    fontWeight: '800',
    marginBottom: 16,
  },

  meta: {
    backgroundColor: '#1C1C3A',
    borderRadius: 14,
    padding: 14,
    marginBottom: 20,
  },

  metaText: {
    color: '#aaa',
    fontSize: 14,
    marginBottom: 6,
  },

  metaValue: {
    color: '#fff',
    fontWeight: '600',
  },

  /* 🔘 ACTIONS */
  actionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },

  messageBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFB800',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 14,
    marginRight: 12,
  },

  messageText: {
    color: '#0B0433',
    fontWeight: '700',
    marginLeft: 8,
    fontSize: 15,
  },

  favoriteBtn: {
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 1.5,
    borderColor: '#FFB800',
    justifyContent: 'center',
    alignItems: 'center',
  },

  favoriteActive: {
    borderColor: '#FF3B3B',
  },

  sectionTitle: {
    color: '#FFB800',
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 8,
  },

  description: {
    color: '#ddd',
    fontSize: 14,
    lineHeight: 20,
  },
});
