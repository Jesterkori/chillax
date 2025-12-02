import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const {width} = Dimensions.get('window');

const SleepScreen = () => {
  const [sleepHours, setSleepHours] = useState(7.5);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>Sleep Tracker</Text>
        </View>

        <View style={styles.sleepCard}>
          <Text style={styles.sleepCardTitle}>Last Night</Text>
          <View style={styles.sleepCircle}>
            <Icon name="sleep" size={48} color="#6C63FF" />
            <Text style={styles.sleepHours}>{sleepHours}h</Text>
          </View>
          <Text style={styles.sleepQuality}>Good Quality Sleep</Text>
        </View>

        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <Icon name="bed" size={24} color="#6C63FF" />
            <Text style={styles.statValue}>11:30 PM</Text>
            <Text style={styles.statLabel}>Bedtime</Text>
          </View>
          <View style={styles.statBox}>
            <Icon name="weather-sunny" size={24} color="#FFD93D" />
            <Text style={styles.statValue}>7:00 AM</Text>
            <Text style={styles.statLabel}>Wake Up</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>This Week</Text>
          <View style={styles.chartPlaceholder}>
            <Icon name="chart-bar" size={60} color="#B2BEC3" />
            <Text style={styles.chartPlaceholderText}>
              Sleep chart will appear here
            </Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Sleep Tips</Text>
          <View style={styles.tipCard}>
            <Icon name="lightbulb-on" size={24} color="#FFD93D" />
            <Text style={styles.tipText}>
              Try to maintain a consistent sleep schedule
            </Text>
          </View>
          <View style={styles.tipCard}>
            <Icon name="cellphone-off" size={24} color="#FF6584" />
            <Text style={styles.tipText}>
              Avoid screens 30 minutes before bed
            </Text>
          </View>
        </View>

        <TouchableOpacity style={styles.logButton}>
          <Icon name="plus-circle" size={24} color="white" />
          <Text style={styles.logButtonText}>Log Sleep</Text>
        </TouchableOpacity>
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
    padding: 20,
    paddingTop: 10,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2D3436',
  },
  sleepCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 24,
    margin: 20,
    marginTop: 10,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  sleepCardTitle: {
    fontSize: 16,
    color: '#636E72',
    marginBottom: 16,
  },
  sleepCircle: {
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: '#6C63FF20',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  sleepHours: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#6C63FF',
    marginTop: 8,
  },
  sleepQuality: {
    fontSize: 16,
    color: '#2D3436',
    fontWeight: '600',
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: 20,
  },
  statBox: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    width: width * 0.42,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  statValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2D3436',
    marginTop: 8,
  },
  statLabel: {
    fontSize: 14,
    color: '#636E72',
    marginTop: 4,
  },
  section: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2D3436',
    marginBottom: 12,
  },
  chartPlaceholder: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 40,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  chartPlaceholderText: {
    fontSize: 14,
    color: '#B2BEC3',
    marginTop: 12,
  },
  tipCard: {
    flexDirection: 'row',
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  tipText: {
    flex: 1,
    fontSize: 14,
    color: '#2D3436',
    marginLeft: 12,
  },
  logButton: {
    flexDirection: 'row',
    backgroundColor: '#6C63FF',
    borderRadius: 12,
    padding: 16,
    margin: 20,
    marginTop: 0,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#6C63FF',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  logButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 8,
  },
});

export default SleepScreen;
