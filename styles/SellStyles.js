import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0B0433',
    padding: 20,
  },

  header: {
    alignItems: 'center',
    marginTop: 40,
    marginBottom: 20,
  },

  headerTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#FFB800',
  },

  createButton: {
    backgroundColor: '#FFB800',
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
    marginBottom: 30,
  },

  createButtonText: {
    color: '#0B0433',
    fontSize: 16,
    fontWeight: '700',
  },

  sectionTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 14,
  },

  cardRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
  },

  card: {
    width: '48%',
    backgroundColor: '#1C1C3A',
    borderRadius: 16,
    padding: 18,
  },

  cardNumber: {
    color: '#FFB800',
    fontSize: 26,
    fontWeight: '700',
  },

  cardText: {
    color: '#FFFFFF',
    marginTop: 6,
  },
});
