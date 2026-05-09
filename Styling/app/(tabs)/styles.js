// app/(tabs)/styles.js
import { StyleSheet, Platform } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: Platform.OS === 'ios' ? 60 : 40,
    backgroundColor: '#f5f5f5',
  },
  headerControls: {
    paddingHorizontal: 20,
    marginBottom: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 26,
    fontWeight: 'bold',
  },
  listContainer: {
    paddingBottom: 40,
    alignItems: 'center',
  },
  // Normal Card State
  cardContainer: {
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#333',
    borderRadius: 20,
    width: 310,
    padding: 20,
    marginVertical: 10,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 5,
      },
      android: {
        elevation: 8,
      },
    }),
  },
  // Expanded Card State
  expandedCardContainer: {
    width: 350,
    padding: 30,
    marginVertical: 15,
  },
  cardImageContainer: {
    backgroundColor: 'white',
    borderWidth: 2,
    borderColor: '#333',
    width: 90,
    height: 90,
    borderRadius: 45, // Circle container
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 15,
  },
  expandedImageContainer: {
    width: 130,
    height: 130,
    borderRadius: 65,
  },
  cardImage: {
    width: 60,
    height: 60,
  },
  expandedImage: {
    width: 90,
    height: 90,
  },
  cardName: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  expandedName: {
    fontSize: 28,
  },
  cardOccupation: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 10,
  },
  cardDescription: {
    fontSize: 14,
    fontStyle: 'italic', 
    textAlign: 'center',
    lineHeight: 20,
  },
  themeButton: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 20,
    backgroundColor: '#334155',
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
  }
});