// app/(tabs)/App.js
import React, { useState } from 'react';
import { 
  View, 
  Text, 
  Image, 
  SafeAreaView, 
  TouchableOpacity, 
  FlatList 
} from 'react-native';
import { styles } from './styles';

const DATA = [
  {
    id: '1',
    name: 'Minh Huynh',
    occupation: 'DevOps Engineer',
    description: '"Mastering React Native styling."',
  },
  {
    id: '2',
    name: 'Jane Doe',
    occupation: 'Cloud Architect',
    description: '"Designing resilient AWS infrastructures with high availability focus."',
  },
  {
    id: '3',
    name: 'John Smith',
    occupation: 'Backend Developer',
    description: '"Optimizing Golang microservices and managing distributed systems."',
  }
];

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [expandedId, setExpandedId] = useState(null);

  const cardBackground = isDarkMode ? 'black' : 'blue';
  const textColor = 'white';

  const renderProfileCard = ({ item }) => {
    const isExpanded = expandedId === item.id;

    return (
      // TouchableOpacity wraps the whole card to make it interactive
      <TouchableOpacity 
        onPress={() => setExpandedId(isExpanded ? null : item.id)}
        activeOpacity={0.9}
      >
        <View style={[
          styles.cardContainer, 
          { backgroundColor: cardBackground },
          isExpanded && styles.expandedCardContainer // Conditional style array
        ]}>
          
          <View style={[
            styles.cardImageContainer, 
            isExpanded && styles.expandedImageContainer
          ]}>
            <Image 
              source={require('../assets/images/user.png')} 
              style={[
                styles.cardImage, 
                isExpanded && styles.expandedImage
              ]} 
            />
          </View>

          <Text style={[
            styles.cardName, 
            { color: textColor },
            isExpanded && styles.expandedName
          ]}>
            {item.name}
          </Text>
          
          <Text style={[styles.cardOccupation, { color: textColor }]}>
            {item.occupation}
          </Text>
          
          <Text style={[styles.cardDescription, { color: textColor }]}>
            {item.description}
          </Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.headerControls}>
        <Text style={styles.headerTitle}>Engineers</Text>
        <TouchableOpacity 
          style={styles.themeButton} 
          onPress={() => setIsDarkMode(!isDarkMode)}
        >
          <Text style={styles.buttonText}>
            {isDarkMode ? '🌞 Light' : '🌙 Dark'}
          </Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={DATA}
        renderItem={renderProfileCard}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}