import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

import DashboardScreen from './src/screens/DashboardScreen';
import ExerciseScreen from './src/screens/ExerciseScreen';
import JournalScreen from './src/screens/JournalScreen';
import SleepScreen from './src/screens/SleepScreen';
import ChatbotFloatingButton from './src/components/ChatbotFloatingButton';

const Tab = createBottomTabNavigator();

const App = () => {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Tab.Navigator
          screenOptions={({route}) => ({
            tabBarIcon: ({focused, color, size}) => {
              let iconName = 'home';

              if (route.name === 'Dashboard') {
                iconName = 'view-dashboard';
              } else if (route.name === 'Exercise') {
                iconName = 'run';
              } else if (route.name === 'Journal') {
                iconName = 'notebook';
              } else if (route.name === 'Sleep') {
                iconName = 'sleep';
              }

              return <Icon name={iconName} size={size} color={color} />;
            },
            tabBarActiveTintColor: '#6C63FF',
            tabBarInactiveTintColor: 'gray',
            headerShown: false,
          })}>
          <Tab.Screen name="Dashboard" component={DashboardScreen} />
          <Tab.Screen name="Exercise" component={ExerciseScreen} />
          <Tab.Screen name="Journal" component={JournalScreen} />
          <Tab.Screen name="Sleep" component={SleepScreen} />
        </Tab.Navigator>
        <ChatbotFloatingButton />
      </NavigationContainer>
    </SafeAreaProvider>
  );
};

export default App;
