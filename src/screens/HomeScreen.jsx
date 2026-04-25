import React, { useRef, useCallback, useState } from 'react';
import {
  View,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
} from 'react-native';
import { useHabitStore } from '../hooks/useHabitStore';
import Header from '../components/Header';
import StatsDashboard from '../components/StatsDashboard';
import WeekSelector from '../components/WeekSelector';
import IntentionsSection from '../components/IntentionsSection';
import HabitList from '../components/HabitList';
import StatsView from '../components/StatsView';
import CelebrationOverlay from '../components/CelebrationOverlay';
import SettingsScreen from './SettingsScreen';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';

const HomeScreen = () => {
  const store = useHabitStore();
  const [showSettings, setShowSettings] = useState(false);

  // Loading state
  if (store.isLoading) {
    return (
      <View className="flex-1 bg-[#e8e6e1] dark:bg-[#0c0a09] items-center justify-center">
        <ActivityIndicator size="large" color="#c49a45" />
      </View>
    );
  }

  // Settings screen
  if (showSettings) {
    return (
      <SettingsScreen
        onBack={() => setShowSettings(false)}
        isDarkMode={store.isDarkMode}
        setIsDarkMode={store.setIsDarkMode}
        lang={store.lang}
        setLang={store.setLang}
        monthName={store.monthName}
        monthDays={store.monthDays}
        setMonthDays={store.setMonthDays}
        calendarMode={store.calendarMode}
        setCalendarMode={store.setCalendarMode}
        availableMonths={store.availableMonths}
        handleSelectMonth={store.handleSelectMonth}
        startNewMonth={store.startNewMonth}
        currT={store.currT}
      />
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-[#e8e6e1] dark:bg-[#0c0a09]" edges={['top', 'left', 'right']}>
      <StatusBar style={store.isDarkMode ? 'light' : 'dark'} backgroundColor="transparent" translucent={true} />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1"
      >
        <View
          className="flex-1 bg-white dark:bg-[#1c1917] max-w-lg self-center w-full"
          style={{
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 0 },
            shadowOpacity: 0.15,
            shadowRadius: 20,
            elevation: 10,
          }}
        >
          {/* Header */}
          <Header
            currT={store.currT}
            monthName={store.monthName}
            activeTab={store.activeTab}
            setActiveTab={store.setActiveTab}
            onOpenSettings={() => setShowSettings(true)}
            isDarkMode={store.isDarkMode}
          />

          {/* Main Content */}
          <ScrollView
            showsVerticalScrollIndicator={false}
            className="flex-1 px-6"
            contentContainerStyle={{ paddingBottom: 40, paddingTop: 16 }}
            keyboardShouldPersistTaps="handled"
          >
            {store.activeTab === 'habits' && (
              <View>
                <StatsDashboard
                  lang={store.lang}
                  weeklyProgress={store.weeklyProgress}
                  availableShields={store.availableShields}
                  currT={store.currT}
                  isDarkMode={store.isDarkMode}
                  calendarMode={store.calendarMode}
                />

                <IntentionsSection
                  currT={store.currT}
                  monthIntentions={store.monthIntentions}
                  addIntention={store.addIntention}
                  deleteIntention={store.deleteIntention}
                  isDarkMode={store.isDarkMode}
                />

                <WeekSelector
                  currentWeek={store.currentWeek}
                  setCurrentWeek={store.setCurrentWeek}
                  currT={store.currT}
                  isDarkMode={store.isDarkMode}
                  habits={store.habits}
                  monthDays={store.monthDays}
                />

                <HabitList
                  habits={store.habits}
                  currentWeek={store.currentWeek}
                  monthDays={store.monthDays}
                  availableShields={store.availableShields}
                  currT={store.currT}
                  isDarkMode={store.isDarkMode}
                  lang={store.lang}
                  draftNotes={store.draftNotes}
                  toggleProgress={store.toggleProgress}
                  handleUseShield={store.handleUseShield}
                  updateHabitName={store.updateHabitName}
                  toggleHabitSettings={store.toggleHabitSettings}
                  changeTarget={store.changeTarget}
                  deleteHabit={store.deleteHabit}
                  addEmptyHabitRow={store.addEmptyHabitRow}
                  handleDraftChange={store.handleDraftChange}
                  addHabitNote={store.addHabitNote}
                  deleteHabitNote={store.deleteHabitNote}
                  reorderHabit={store.reorderHabit}
                />
              </View>
            )}

            {store.activeTab === 'stats' && (
              <StatsView
                habits={store.habits}
                weeklyProgress={store.weeklyProgress}
                availableShields={store.availableShields}
                monthReflections={store.monthReflections}
                updateReflections={store.updateReflections}
                currT={store.currT}
                isDarkMode={store.isDarkMode}
              />
            )}
          </ScrollView>
        </View>
      </KeyboardAvoidingView>

      <CelebrationOverlay
        visible={store.showCelebration}
        currT={store.currT}
        isDarkMode={store.isDarkMode}
      />
    </SafeAreaView>
  );
};

export default HomeScreen;
