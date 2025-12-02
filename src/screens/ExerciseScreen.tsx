import React from 'react';
import {View, Text, StyleSheet, ScrollView, TouchableOpacity} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {createMaterialTopTabNavigator} from '@react-navigation/material-top-tabs';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const Tab = createMaterialTopTabNavigator();

const GamesTab = () => {
  const games = [
    {id: 1, name: 'Memory Match', icon: 'cards', color: '#6C63FF'},
    {id: 2, name: 'Puzzle Solver', icon: 'puzzle', color: '#FF6584'},
    {id: 3, name: 'Word Association', icon: 'comment-text', color: '#4ECDC4'},
    {id: 4, name: 'Color Match', icon: 'palette', color: '#FFD93D'},
  ];

  return (
    <ScrollView style={styles.tabContainer}>
      <Text style={styles.tabDescription}>
        Engage your mind with fun, stress-relieving games
      </Text>
      {games.map(game => (
        <TouchableOpacity key={game.id} style={styles.gameCard}>
          <View style={[styles.gameIcon, {backgroundColor: game.color + '20'}]}>
            <Icon name={game.icon} size={32} color={game.color} />
          </View>
          <Text style={styles.gameName}>{game.name}</Text>
          <Icon name="chevron-right" size={24} color="#636E72" />
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
};

const BreathingTab = () => {
  const exercises = [
    {id: 1, name: '4-7-8 Breathing', duration: '5 min', icon: 'lungs'},
    {id: 2, name: 'Box Breathing', duration: '3 min', icon: 'checkbox-blank-outline'},
    {id: 3, name: 'Deep Belly Breathing', duration: '7 min', icon: 'meditation'},
  ];

  return (
    <ScrollView style={styles.tabContainer}>
      <Text style={styles.tabDescription}>
        Calm your mind with guided breathing exercises
      </Text>
      {exercises.map(exercise => (
        <TouchableOpacity key={exercise.id} style={styles.exerciseCard}>
          <View style={styles.exerciseIcon}>
            <Icon name={exercise.icon} size={32} color="#6C63FF" />
          </View>
          <View style={styles.exerciseInfo}>
            <Text style={styles.exerciseName}>{exercise.name}</Text>
            <Text style={styles.exerciseDuration}>{exercise.duration}</Text>
          </View>
          <TouchableOpacity style={styles.playButton}>
            <Icon name="play-circle" size={40} color="#6C63FF" />
          </TouchableOpacity>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
};

const ExerciseScreen = () => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Exercises</Text>
      </View>
      <Tab.Navigator
        screenOptions={{
          tabBarActiveTintColor: '#6C63FF',
          tabBarInactiveTintColor: '#636E72',
          tabBarIndicatorStyle: {backgroundColor: '#6C63FF'},
          tabBarLabelStyle: {fontWeight: '600'},
        }}>
        <Tab.Screen name="Games" component={GamesTab} />
        <Tab.Screen name="Breathing" component={BreathingTab} />
      </Tab.Navigator>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  header: {
    padding: 20,
    paddingTop: 10,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2D3436',
  },
  tabContainer: {
    flex: 1,
    padding: 16,
  },
  tabDescription: {
    fontSize: 14,
    color: '#636E72',
    marginBottom: 16,
    textAlign: 'center',
  },
  gameCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  gameIcon: {
    width: 56,
    height: 56,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  gameName: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
    color: '#2D3436',
  },
  exerciseCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  exerciseIcon: {
    width: 56,
    height: 56,
    borderRadius: 12,
    backgroundColor: '#6C63FF20',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  exerciseInfo: {
    flex: 1,
  },
  exerciseName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2D3436',
  },
  exerciseDuration: {
    fontSize: 14,
    color: '#636E72',
    marginTop: 4,
  },
  playButton: {
    marginLeft: 8,
  },
});

export default ExerciseScreen;
