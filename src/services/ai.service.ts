import AsyncStorage from '@react-native-async-storage/async-storage';

export interface JournalEntry {
  id: string;
  date: string;
  mood: string;
  text: string;
}

export class AIService {
  private static readonly JOURNAL_KEY = 'journal_entries';
  private static readonly API_ENDPOINT = 'YOUR_AI_API_ENDPOINT';

  static async saveJournalEntry(entry: JournalEntry): Promise<void> {
    try {
      const existingEntries = await this.getJournalEntries();
      const updatedEntries = [...existingEntries, entry];
      await AsyncStorage.setItem(
        this.JOURNAL_KEY,
        JSON.stringify(updatedEntries),
      );
    } catch (error) {
      console.error('Error saving journal entry:', error);
      throw error;
    }
  }

  static async getJournalEntries(): Promise<JournalEntry[]> {
    try {
      const entries = await AsyncStorage.getItem(this.JOURNAL_KEY);
      return entries ? JSON.parse(entries) : [];
    } catch (error) {
      console.error('Error getting journal entries:', error);
      return [];
    }
  }

  static async getWeeklyAnalytics(): Promise<any> {
    try {
      const entries = await this.getJournalEntries();
      const oneWeekAgo = new Date();
      oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);

      const weeklyEntries = entries.filter(
        entry => new Date(entry.date) >= oneWeekAgo,
      );

      return this.generateAnalytics(weeklyEntries);
    } catch (error) {
      console.error('Error getting weekly analytics:', error);
      return null;
    }
  }

  static async getMonthlyAnalytics(): Promise<any> {
    try {
      const entries = await this.getJournalEntries();
      const oneMonthAgo = new Date();
      oneMonthAgo.setMonth(oneMonthAgo.getMonth() - 1);

      const monthlyEntries = entries.filter(
        entry => new Date(entry.date) >= oneMonthAgo,
      );

      return this.generateAnalytics(monthlyEntries);
    } catch (error) {
      console.error('Error getting monthly analytics:', error);
      return null;
    }
  }

  private static generateAnalytics(entries: JournalEntry[]): any {
    const moodCounts: {[key: string]: number} = {};
    entries.forEach(entry => {
      moodCounts[entry.mood] = (moodCounts[entry.mood] || 0) + 1;
    });

    const dominantMood = Object.keys(moodCounts).reduce((a, b) =>
      moodCounts[a] > moodCounts[b] ? a : b,
    );

    return {
      totalEntries: entries.length,
      moodCounts,
      dominantMood,
      entries,
    };
  }

  static async getAISummary(entries: JournalEntry[]): Promise<string> {
    try {
      const response = await fetch(this.API_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          entries: entries.map(e => ({
            mood: e.mood,
            text: e.text,
            date: e.date,
          })),
        }),
      });

      const data = await response.json();
      return data.summary;
    } catch (error) {
      console.error('Error getting AI summary:', error);
      return 'Unable to generate summary at this time.';
    }
  }

  static async getChatbotResponse(message: string): Promise<string> {
    try {
      const journalContext = await this.getJournalEntries();

      const response = await fetch(this.API_ENDPOINT + '/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message,
          context: journalContext.slice(-10),
        }),
      });

      const data = await response.json();
      return data.response;
    } catch (error) {
      console.error('Error getting chatbot response:', error);
      return 'I\'m here to help. Could you tell me more about that?';
    }
  }
}
