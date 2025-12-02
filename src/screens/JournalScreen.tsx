import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Dimensions,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const {width} = Dimensions.get('window');

const JournalScreen = () => {
  const [selectedMood, setSelectedMood] = useState('');
  const [journalText, setJournalText] = useState('');

  const moods = [
    {id: 'happy', emoji: 'emoticon-happy', color: '#FFD93D', label: 'Happy'},
    {id: 'calm', emoji: 'emoticon-cool', color: '#4ECDC4', label: 'Calm'},
    {id: 'sad', emoji: 'emoticon-sad', color: '#6C63FF', label: 'Sad'},
    {id: 'anxious', emoji: 'emoticon-confused', color: '#FF6584', label: 'Anxious'},
    {id: 'energetic', emoji: 'emoticon-excited', color: '#95E1D3', label: 'Energetic'},
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>Journal</Text>
          <TouchableOpacity>
            <Icon name="chart-line" size={24} color="#6C63FF" />
          </TouchableOpacity>
        </View>

        <View style={styles.moodSection}>
          <Text style={styles.sectionTitle}>How are you feeling?</Text>
          <View style={styles.moodContainer}>
            {moods.map(mood => (
              <TouchableOpacity
                key={mood.id}
                style={[
                  styles.moodButton,
                  selectedMood === mood.id && {
                    backgroundColor: mood.color + '40',
                    borderColor: mood.color,
                  },
                ]}
                onPress={() => setSelectedMood(mood.id)}>
                <Icon
                  name={mood.emoji}
                  size={32}
                  color={selectedMood === mood.id ? mood.color : '#636E72'}
                />
                <Text
                  style={[
                    styles.moodLabel,
                    selectedMood === mood.id && {color: mood.color},
                  ]}>
                  {mood.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.journalSection}>
          <Text style={styles.sectionTitle}>Write your thoughts</Text>
          <TextInput
            style={styles.journalInput}
            placeholder="How was your day? What's on your mind?"
            placeholderTextColor="#B2BEC3"
            multiline
            numberOfLines={10}
            textAlignVertical="top"
            value={journalText}
            onChangeText={setJournalText}
          />
        </View>

        <TouchableOpacity style={styles.saveButton}>
          <Text style={styles.saveButtonText}>Save Entry</Text>
        </TouchableOpacity>

        <View style={styles.analyticsSection}>
          <View style={styles.analyticsHeader}>
            <Text style={styles.sectionTitle}>This Week</Text>
            <TouchableOpacity>
              <Text style={styles.viewAllText}>View All</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.analyticsCard}>
            <Icon name="chart-arc" size={40} color="#6C63FF" />
            <View style={styles.analyticsText}>
              <Text style={styles.analyticsTitle}>Weekly Mood Summary</Text>
              <Text style={styles.analyticsSubtitle}>
                AI-powered insights coming soon
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    paddingTop: 10,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2D3436',
  },
  moodSection: {
    padding: 20,
    paddingTop: 0,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2D3436',
    marginBottom: 12,
  },
  moodContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  moodButton: {
    width: width * 0.28,
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
    marginBottom: 12,
    borderWidth: 2,
    borderColor: 'transparent',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  moodLabel: {
    fontSize: 12,
    color: '#636E72',
    marginTop: 8,
    fontWeight: '500',
  },
  journalSection: {
    padding: 20,
    paddingTop: 0,
  },
  journalInput: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    color: '#2D3436',
    minHeight: 150,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  saveButton: {
    backgroundColor: '#6C63FF',
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 20,
    alignItems: 'center',
    shadowColor: '#6C63FF',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  saveButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  analyticsSection: {
    padding: 20,
  },
  analyticsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  viewAllText: {
    color: '#6C63FF',
    fontSize: 14,
    fontWeight: '600',
  },
  analyticsCard: {
    flexDirection: 'row',
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  analyticsText: {
    marginLeft: 16,
    flex: 1,
  },
  analyticsTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2D3436',
  },
  analyticsSubtitle: {
    fontSize: 14,
    color: '#636E72',
    marginTop: 4,
  },
});

export default JournalScreen;
