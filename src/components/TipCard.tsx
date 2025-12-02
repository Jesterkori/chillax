import React, {useState, useEffect} from 'react';
import {View, Text, StyleSheet} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const tips = [
  {
    id: 1,
    text: 'Take a 5-minute break every hour to stretch and breathe',
    icon: 'yoga',
  },
  {
    id: 2,
    text: 'Drink water regularly to stay hydrated and focused',
    icon: 'cup-water',
  },
  {
    id: 3,
    text: 'Practice gratitude by writing down 3 things you\'re thankful for',
    icon: 'heart',
  },
  {
    id: 4,
    text: 'Get 7-9 hours of quality sleep for better mental health',
    icon: 'sleep',
  },
  {
    id: 5,
    text: 'Connect with a friend or loved one today',
    icon: 'account-group',
  },
];

const TipCard = () => {
  const [currentTip, setCurrentTip] = useState(tips[0]);

  useEffect(() => {
    const randomTip = tips[Math.floor(Math.random() * tips.length)];
    setCurrentTip(randomTip);
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.iconContainer}>
        <Icon name={currentTip.icon} size={24} color="#6C63FF" />
      </View>
      <View style={styles.textContainer}>
        <Text style={styles.label}>Tip of the Day</Text>
        <Text style={styles.tipText}>{currentTip.text}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: '#6C63FF',
    borderRadius: 16,
    padding: 16,
    margin: 20,
    marginTop: 10,
    shadowColor: '#6C63FF',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'white',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  textContainer: {
    flex: 1,
  },
  label: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.8)',
    fontWeight: '600',
    marginBottom: 4,
  },
  tipText: {
    fontSize: 14,
    color: 'white',
    lineHeight: 20,
  },
});

export default TipCard;
