import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';

import MorningQuestionsScreen from './screens/MorningQuestionsScreen';
import EveningAnalysisScreen from './screens/EveningAnalysisScreen';
import AnalyticsScreen from './screens/AnalyticsScreen';
import HistoryScreen from './screens/HistoryScreen';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          if (route.name === 'Sabah') {
            iconName = focused ? 'sunny' : 'sunny-outline';
          } else if (route.name === 'Akşam') {
            iconName = focused ? 'moon' : 'moon-outline';
          } else if (route.name === 'Analiz') {
            iconName = focused ? 'analytics' : 'analytics-outline';
          } else if (route.name === 'Geçmiş') {
            iconName = focused ? 'calendar' : 'calendar-outline';
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#6366f1',
        tabBarInactiveTintColor: 'gray',
        headerStyle: {
          backgroundColor: '#6366f1',
        },
        headerTintColor: '#fff',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      })}
    >
      <Tab.Screen 
        name="Sabah" 
        component={MorningQuestionsScreen}
        options={{ title: 'Günlük Koç' }}
      />
      <Tab.Screen 
        name="Akşam" 
        component={EveningAnalysisScreen}
        options={{ title: 'Akşam Analizi' }}
      />
      <Tab.Screen 
        name="Analiz" 
        component={AnalyticsScreen}
        options={{ title: 'Analizler' }}
      />
      <Tab.Screen 
        name="Geçmiş" 
        component={HistoryScreen}
        options={{ title: 'Geçmiş Kayıtlar' }}
      />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="light" />
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Main" component={MainTabs} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
