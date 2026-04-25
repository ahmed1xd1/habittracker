import './global.css';
import React, { useState, useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { View, ActivityIndicator } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import HomeScreen from './src/screens/HomeScreen';
import OnboardingScreen, { ONBOARDING_KEY_EXPORT } from './src/screens/OnboardingScreen';
import CalendarSetupScreen, { CALENDAR_MODE_KEY } from './src/screens/CalendarSetupScreen';

export default function App() {
  const [isReady, setIsReady] = useState(false);
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [showCalendarSetup, setShowCalendarSetup] = useState(false);

  useEffect(() => {
    const init = async () => {
      const [onboardDone, calendarMode] = await Promise.all([
        AsyncStorage.getItem(ONBOARDING_KEY_EXPORT),
        AsyncStorage.getItem(CALENDAR_MODE_KEY),
      ]);
      setShowOnboarding(!onboardDone);
      // Show calendar setup only if onboarding is done but calendar not chosen yet
      setShowCalendarSetup(!!onboardDone && !calendarMode);
      setIsReady(true);
    };
    init();
  }, []);

  // Loading splash
  if (!isReady) {
    return (
      <View style={{ flex: 1, backgroundColor: '#1c1917', alignItems: 'center', justifyContent: 'center' }}>
        <ActivityIndicator color="#daba6a" />
      </View>
    );
  }

  // First launch: Onboarding
  if (showOnboarding) {
    return (
      <SafeAreaProvider>
        <StatusBar style="light" />
        <OnboardingScreen
          onDone={() => {
            setShowOnboarding(false);
            setShowCalendarSetup(true); // After onboarding → calendar setup
          }}
        />
      </SafeAreaProvider>
    );
  }

  // Second launch step: Calendar setup
  if (showCalendarSetup) {
    return (
      <SafeAreaProvider>
        <StatusBar style="light" />
        <CalendarSetupScreen
          onDone={() => setShowCalendarSetup(false)}
        />
      </SafeAreaProvider>
    );
  }

  // Main app
  return (
    <SafeAreaProvider>
      <HomeScreen />
    </SafeAreaProvider>
  );
}
