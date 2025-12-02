# Mental Wellness App 🧠

A comprehensive AI-powered mental health and wellness mobile application for students, built with React Native.

## Features

### 🏠 Dashboard
- Personalized greeting based on time of day
- Daily activity streak tracking
- Quick stats overview (journal count, sleep average)
- Random wellness tips that appear throughout the day
- Quick action shortcuts

### 🎮 Exercise Tab
Two sub-tabs for mental wellness activities:

#### Games
- Memory Match
- Puzzle Solver
- Word Association
- Color Match

#### Breathing Exercises
- 4-7-8 Breathing (5 min)
- Box Breathing (3 min)
- Deep Belly Breathing (7 min)

### 📔 Journal
- **Mood Tracking**: Select from 5 mood states (Happy, Calm, Sad, Anxious, Energetic)
- **Daily Journaling**: Write your thoughts and reflections
- **AI Analytics**:
  - Weekly mood summaries
  - Monthly analytics
  - AI-powered insights based on your journal entries
  - Trend analysis and personalized recommendations

### 🤖 AI Chatbot
- Floating action button (bottom right corner)
- Context-aware responses using your journal data
- Available throughout the app
- Provides emotional support and wellness tips

### 😴 Sleep Monitor
- Log sleep hours
- Track bedtime and wake-up time
- Weekly sleep chart visualization
- Sleep quality assessment
- Personalized sleep tips

### 💡 Tips & Recommendations
- Daily wellness tips appear on the dashboard
- Context-aware suggestions based on your activity
- Sleep hygiene recommendations
- Mental health resources

## Tech Stack

- **Framework**: React Native 0.73
- **Navigation**: React Navigation (Bottom Tabs + Stack)
- **UI Components**: React Native Vector Icons
- **Charts**: React Native Chart Kit
- **Storage**: AsyncStorage for local data persistence
- **AI Integration**: Ready for AI API integration (OpenAI, Claude, etc.)
- **Language**: TypeScript

## Project Structure

```
mental-wellness-app/
├── src/
│   ├── screens/
│   │   ├── DashboardScreen.tsx
│   │   ├── ExerciseScreen.tsx
│   │   ├── JournalScreen.tsx
│   │   └── SleepScreen.tsx
│   ├── components/
│   │   ├── ChatbotFloatingButton.tsx
│   │   └── TipCard.tsx
│   └── services/
│       ├── ai.service.ts
│       └── storage.service.ts
├── App.tsx
├── package.json
└── README.md
```

## Setup Instructions

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn
- React Native development environment set up
- For iOS: Xcode and CocoaPods
- For Android: Android Studio and SDK

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd mental
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **iOS Setup** (macOS only)
   ```bash
   cd ios
   pod install
   cd ..
   ```

4. **Run the app**

   For iOS:
   ```bash
   npm run ios
   ```

   For Android:
   ```bash
   npm run android
   ```

## AI Integration Setup

To enable AI features, you need to configure your AI API:

1. Update the `API_ENDPOINT` in `src/services/ai.service.ts`
2. Add your API key to environment variables
3. Configure the chatbot and analytics endpoints

Example:
```typescript
private static readonly API_ENDPOINT = 'https://api.openai.com/v1/chat/completions';
```

## Team Collaboration Guide

### Git Workflow

1. **Always pull before starting work**
   ```bash
   git pull origin main
   ```

2. **Create a feature branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

3. **Make your changes and commit**
   ```bash
   git add .
   git commit -m "Add: description of your changes"
   ```

4. **Push your branch**
   ```bash
   git push origin feature/your-feature-name
   ```

5. **Create a Pull Request** on GitHub for review

### Task Division

You can divide work among team members:

**Member 1 - UI/UX & Dashboard**
- Enhance dashboard design
- Add animations and transitions
- Improve tip card rotation logic
- Create onboarding screens

**Member 2 - Exercise Features**
- Implement actual games
- Build breathing exercise animations
- Add guided meditation audio
- Create exercise completion tracking

**Member 3 - Journal & Analytics**
- Implement mood tracking charts
- Build analytics visualizations
- Integrate AI for sentiment analysis
- Create export functionality

**Member 4 - AI & Backend**
- Set up AI API integration
- Implement chatbot logic
- Build data analysis algorithms
- Create recommendation engine

**Member 5 - Sleep & Data**
- Build sleep tracking features
- Implement data persistence
- Create backup/sync functionality
- Add notification reminders

## Hackathon Standout Features

✨ **What Makes This Special:**

1. **AI-Powered Insights**: Unlike basic journaling apps, this uses AI to analyze patterns and provide personalized recommendations
2. **Gamification**: Mental wellness games make therapy fun and engaging
3. **Holistic Approach**: Combines journaling, sleep, breathing, and social support
4. **Mobile-First**: Built specifically for students who are always on their phones
5. **Privacy-Focused**: Local data storage with optional cloud sync
6. **Context-Aware Chatbot**: Uses your journal history to provide personalized support

## Future Enhancements

- [ ] Social features (anonymous community support groups)
- [ ] Integration with wearables (Fitbit, Apple Watch)
- [ ] Push notifications for reminders
- [ ] Therapist connection feature
- [ ] Crisis hotline integration
- [ ] Dark mode
- [ ] Multi-language support
- [ ] Export data as PDF reports

## Contributing

1. Check the issues tab for tasks
2. Assign yourself to a task before starting
3. Follow the code style (run `npm run lint`)
4. Write clear commit messages
5. Test your changes before pushing
6. Request reviews from team members

## License

MIT License - feel free to use this for your hackathon!

## Support

For questions or issues, contact the team lead or create an issue in the repository.

---

**Built with ❤️ for student mental wellness**
