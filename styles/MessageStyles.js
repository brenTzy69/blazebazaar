import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },

  headerTitle: {
    flex: 1,
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },

  centerTitle: {
    color: '#fff',
    fontSize: 28,
    fontWeight: '700',
    textAlign: 'center',
    marginTop: 40,
  },

  subTitle: {
    color: '#4C8DFF',
    fontSize: 14,
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 20,
  },

  messages: {
    paddingHorizontal: 16,
    paddingBottom: 80,
  },

  bubble: {
    alignSelf: 'flex-end',
    backgroundColor: '#4C8DFF',
    borderRadius: 18,
    padding: 12,
    marginBottom: 10,
    maxWidth: '75%',
  },

  bubbleText: {
    color: '#fff',
    fontSize: 15,
  },

  inputRow: {
    position: 'absolute',
    bottom: 0,
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    backgroundColor: '#1A1A1A',
    width: '100%',
  },

  input: {
    flex: 1,
    backgroundColor: '#2A2A2A',
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 8,
    color: '#fff',
    marginRight: 10,
  },
});
