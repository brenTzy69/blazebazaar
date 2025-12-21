import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0B0433',
    padding: 20,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },

  headerTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },

  publish: {
    color: '#4C8DFF',
    fontSize: 16,
    fontWeight: '600',
  },

  userRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },

  userAvatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
    marginRight: 12,
  },

  username: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '600',
  },

  subText: {
    color: '#aaa',
    fontSize: 12,
  },

  /* 📸 PHOTO PICKER */
  photoBox: {
    height: 220, // 🔥 REQUIRED
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#2A245A',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
    overflow: 'hidden', // 🔥 REQUIRED
  },

  photoPreview: {
    width: '100%', // 🔥 REQUIRED
    height: '100%', // 🔥 REQUIRED
    borderRadius: 16,
  },

  addPhotoText: {
    color: '#FFB800',
    fontSize: 16,
    marginTop: 8,
    fontWeight: '600',
  },

  photoHint: {
    color: '#888',
    fontSize: 12,
    marginTop: 4,
  },

  /* INPUTS */
  input: {
    backgroundColor: '#1C1C3A',
    borderRadius: 14,
    padding: 16,
    color: '#fff',
    marginBottom: 14,
  },

  description: {
    height: 120,
    textAlignVertical: 'top',
  },

  locationRow: {
    marginTop: 20,
    borderTopWidth: 1,
    borderTopColor: '#1C1C3A',
    paddingTop: 16,
  },

  locationTitle: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },

  dropdown: {
    backgroundColor: '#1C1C3A',
    borderRadius: 12,
    marginTop: 6,
    marginBottom: 12,
  },

  dropdownItem: {
    padding: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#2E2E5E',
  },

  dropdownText: {
    color: '#fff',
    fontSize: 15,
  },

  locationInput: {
    backgroundColor: '#1C1C3A',
    borderRadius: 14,
    padding: 14,
    color: '#fff',
    marginTop: 8,
  },

  locationText: {
    color: '#aaa',
    fontSize: 13,
  },
});
