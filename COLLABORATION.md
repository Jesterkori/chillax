# Team Collaboration Guide

## Quick Start for Team Members

### First Time Setup

1. **Install Git** (if not already installed)
   - Download from: https://git-scm.com/downloads

2. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd mental
   ```

3. **Install Node.js** (v18 or higher)
   - Download from: https://nodejs.org/

4. **Install dependencies**
   ```bash
   npm install
   ```

5. **Set up your development environment**
   - iOS: Install Xcode from Mac App Store + run `cd ios && pod install`
   - Android: Install Android Studio + Android SDK

## Daily Workflow

### Starting Your Work Day

```bash
# 1. Make sure you're on main branch
git checkout main

# 2. Pull latest changes
git pull origin main

# 3. Create a new branch for your task
git checkout -b feature/your-task-name
```

### While Working

```bash
# Check what files you've changed
git status

# Add your changes
git add .

# Commit with a clear message
git commit -m "Add: brief description of what you did"

# Push to your branch
git push origin feature/your-task-name
```

### Finishing Your Task

1. Push your final changes
2. Go to GitHub
3. Create a Pull Request
4. Ask a team member to review
5. Merge after approval

## Branch Naming Convention

- `feature/` - New features (e.g., `feature/journal-analytics`)
- `fix/` - Bug fixes (e.g., `fix/chatbot-crash`)
- `ui/` - UI improvements (e.g., `ui/dashboard-cards`)
- `refactor/` - Code refactoring (e.g., `refactor/api-service`)

## Commit Message Format

Use clear, descriptive commit messages:

- `Add: [description]` - Adding new features
- `Fix: [description]` - Bug fixes
- `Update: [description]` - Updating existing features
- `Refactor: [description]` - Code improvements
- `Docs: [description]` - Documentation changes

Examples:
```bash
git commit -m "Add: breathing exercise animation"
git commit -m "Fix: chatbot modal not closing on Android"
git commit -m "Update: dashboard card styling"
```

## Task Assignment

### Current Sprint Tasks

#### High Priority
- [ ] Implement breathing exercise animations
- [ ] Connect AI API for chatbot
- [ ] Build journal analytics charts
- [ ] Add sleep tracking functionality
- [ ] Create game implementations

#### Medium Priority
- [ ] Add onboarding screens
- [ ] Implement notifications
- [ ] Create settings screen
- [ ] Add data export feature
- [ ] Build user profile

#### Low Priority
- [ ] Add animations and transitions
- [ ] Implement dark mode
- [ ] Add sound effects
- [ ] Create app icon and splash screen

### Claiming a Task

1. Find a task in the list above
2. Create an issue on GitHub
3. Assign yourself to the issue
4. Move it to "In Progress"
5. Create your branch and start coding!

## Code Style Guidelines

### TypeScript/JavaScript

```typescript
// Use descriptive variable names
const userJournalEntries = [];  // Good
const data = [];                 // Bad

// Use async/await instead of promises
const fetchData = async () => {
  const result = await api.getData();
  return result;
};

// Add types to function parameters
const calculateStreak = (days: number): number => {
  return days;
};
```

### React Components

```typescript
// Use functional components with hooks
const MyComponent = () => {
  const [state, setState] = useState('');

  return (
    <View>
      <Text>{state}</Text>
    </View>
  );
};

// Export at the bottom
export default MyComponent;
```

### Styling

```typescript
// Keep styles at the bottom of the file
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
});
```

## Testing Your Changes

### Before Committing

1. **Run the app** and test your feature
   ```bash
   npm run android  # or npm run ios
   ```

2. **Check for errors**
   ```bash
   npm run lint
   ```

3. **Test on both platforms** if possible (iOS and Android)

4. **Test edge cases**
   - Empty states
   - Long text
   - No internet connection
   - Different screen sizes

## Resolving Merge Conflicts

If you get merge conflicts:

```bash
# 1. Pull the latest changes
git pull origin main

# 2. Git will tell you which files have conflicts
# 3. Open those files and look for:
<<<<<<< HEAD
your changes
=======
their changes
>>>>>>> main

# 4. Manually fix the conflicts
# 5. Remove the conflict markers
# 6. Save the file

# 7. Add the resolved files
git add .

# 8. Complete the merge
git commit -m "Resolve merge conflicts"
```

## Communication Best Practices

### Daily Standup (15 minutes)

Share:
1. What did you do yesterday?
2. What will you do today?
3. Any blockers or issues?

### When to Ask for Help

- Stuck for more than 30 minutes
- Not sure about the approach
- Need design clarification
- API integration issues

### Where to Communicate

- **Quick questions**: Team chat (WhatsApp/Slack/Discord)
- **Code reviews**: GitHub Pull Requests
- **Bugs**: GitHub Issues
- **Decisions**: Team meetings

## File Organization

### Where to Put Your Code

```
src/
├── screens/          # Full screen components
│   └── NewScreen.tsx
├── components/       # Reusable UI components
│   └── Button.tsx
├── services/         # API calls, data logic
│   └── api.service.ts
├── utils/           # Helper functions
│   └── formatDate.ts
├── types/           # TypeScript types
│   └── index.ts
└── constants/       # App constants
    └── colors.ts
```

## Common Issues & Solutions

### Issue: "Metro bundler not starting"
```bash
# Solution
npx react-native start --reset-cache
```

### Issue: "Module not found"
```bash
# Solution
rm -rf node_modules
npm install
```

### Issue: "iOS build failing"
```bash
# Solution
cd ios
pod deintegrate
pod install
cd ..
```

### Issue: "Android build failing"
```bash
# Solution
cd android
./gradlew clean
cd ..
```

## Hackathon Tips

### Time Management
- **Day 1**: Set up + Core features
- **Day 2**: Feature development + Integration
- **Day 3**: Polish + Testing + Presentation

### Priority Order
1. Make it work (functionality)
2. Make it pretty (UI/UX)
3. Make it fast (optimization)

### Before Demo
- [ ] Test all features
- [ ] Fix critical bugs
- [ ] Prepare demo script
- [ ] Take screenshots
- [ ] Prepare pitch deck

## Resources

### Learning Resources
- [React Native Docs](https://reactnative.dev/docs/getting-started)
- [React Navigation](https://reactnavigation.org/docs/getting-started)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html)

### Design Inspiration
- [Dribbble - Mental Health Apps](https://dribbble.com/search/mental-health-app)
- [Behance - Wellness Apps](https://www.behance.net/search/projects?search=wellness%20app)

### Icons & Assets
- [React Native Vector Icons](https://oblador.github.io/react-native-vector-icons/)
- [Undraw Illustrations](https://undraw.co/)

## Emergency Contacts

- **Team Lead**: [Name + Contact]
- **Backend Lead**: [Name + Contact]
- **UI/UX Lead**: [Name + Contact]
- **Git Issues**: Ask in team chat

---

Remember: Communication is key! Don't hesitate to ask questions and help each other out. We're a team! 🚀
