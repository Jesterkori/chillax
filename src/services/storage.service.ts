import AsyncStorage from '@react-native-async-storage/async-storage';

export interface SleepData {
  id: string;
  date: string;
  bedtime: string;
  wakeTime: string;
  hours: number;
  quality: 'poor' | 'fair' | 'good' | 'excellent';
}

export class StorageService {
  private static readonly SLEEP_KEY = 'sleep_data';
  private static readonly STREAK_KEY = 'daily_streak';
  private static readonly LAST_ACTIVITY_KEY = 'last_activity_date';

  static async saveSleepData(data: SleepData): Promise<void> {
    try {
      const existingData = await this.getSleepData();
      const updatedData = [...existingData, data];
      await AsyncStorage.setItem(this.SLEEP_KEY, JSON.stringify(updatedData));
    } catch (error) {
      console.error('Error saving sleep data:', error);
      throw error;
    }
  }

  static async getSleepData(): Promise<SleepData[]> {
    try {
      const data = await AsyncStorage.getItem(this.SLEEP_KEY);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error getting sleep data:', error);
      return [];
    }
  }

  static async updateStreak(): Promise<number> {
    try {
      const today = new Date().toDateString();
      const lastActivity = await AsyncStorage.getItem(this.LAST_ACTIVITY_KEY);
      const currentStreak = await this.getStreak();

      if (lastActivity === today) {
        return currentStreak;
      }

      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);

      const newStreak =
        lastActivity === yesterday.toDateString() ? currentStreak + 1 : 1;

      await AsyncStorage.setItem(this.STREAK_KEY, String(newStreak));
      await AsyncStorage.setItem(this.LAST_ACTIVITY_KEY, today);

      return newStreak;
    } catch (error) {
      console.error('Error updating streak:', error);
      return 0;
    }
  }

  static async getStreak(): Promise<number> {
    try {
      const streak = await AsyncStorage.getItem(this.STREAK_KEY);
      return streak ? parseInt(streak, 10) : 0;
    } catch (error) {
      console.error('Error getting streak:', error);
      return 0;
    }
  }

  static async clearAllData(): Promise<void> {
    try {
      await AsyncStorage.clear();
    } catch (error) {
      console.error('Error clearing data:', error);
      throw error;
    }
  }
}
