import React, { useState, useEffect, useRef } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert } from 'react-native';
import { Settings, Flame, CheckCircle2, Shield } from 'lucide-react-native';
import { calculateStreak } from '../utils/helpers';
import { weekThemes, getWeekTheme } from '../constants/themes';
import HabitSettingsDrawer from './HabitSettingsDrawer';

const HabitRow = ({
  habit,
  habitIndex,
  habitsLength,
  currentWeek,
  monthDays,
  availableShields,
  currT,
  isDarkMode,
  lang,
  draftNotes,
  toggleProgress,
  handleUseShield,
  updateHabitName,
  toggleHabitSettings,
  changeTarget,
  deleteHabit,
  handleDraftChange,
  addHabitNote,
  deleteHabitNote,
  reorderHabit,
}) => {
  const theme = getWeekTheme(currentWeek);
  const themeColor = isDarkMode ? theme.colorDark : theme.color;
  const currentStreak = calculateStreak(habit.progress, habit.target);

  const [localName, setLocalName] = useState(habit.name);
  const [isEditing, setIsEditing] = useState(false);
  const nameInputRef = useRef(null);
  useEffect(() => { setLocalName(habit.name); }, [habit.id]);

  const handleNameBlur = () => {
    setIsEditing(false);
    if (localName !== habit.name) updateHabitName(habit.id, localName);
  };

  const handleNameTap = () => {
    setIsEditing(true);
    setTimeout(() => nameInputRef.current?.focus(), 50);
  };

  return (
    <View>
      <View className="flex-col mb-6">
        <View className="flex-row justify-between items-end pb-1">
          {/* Left side: Name input + streak + settings gear */}
          <View className="flex-1 flex-col pr-3">
            {/* Streak badge */}
            {habit.name.trim() !== '' && currentStreak > 0 && (
              <View className="flex-row items-center mb-1">
                <View className="flex-row items-center bg-orange-50 dark:bg-orange-900/20 px-1.5 py-0.5 rounded-full border border-orange-100 dark:border-orange-800/30">
                  <Flame size={10} color={isDarkMode ? '#fb923c' : '#f97316'} />
                  <Text className="text-[9px] font-bold text-orange-500 dark:text-orange-400 ml-0.5">
                    {currentStreak}
                  </Text>
                </View>
              </View>
            )}

            {/* Name display / editable input */}
            <View className="flex-row items-center mt-1">
              {isEditing ? (
                <TextInput
                  ref={nameInputRef}
                  value={localName}
                  onChangeText={setLocalName}
                  onBlur={handleNameBlur}
                  placeholder={currT.addHabitPlaceholder}
                  placeholderTextColor={isDarkMode ? '#52525b' : '#d1d5db'}
                  autoFocus
                  className={`flex-1 bg-transparent py-1 text-sm font-medium ${
                    currentStreak > 3
                      ? 'text-[#3d362e] dark:text-white'
                      : 'text-[#6b6255] dark:text-[#a8a29e]'
                  }`}
                />
              ) : (
                <TouchableOpacity
                  onPress={handleNameTap}
                  activeOpacity={0.6}
                  style={{ flex: 1, paddingVertical: 4 }}
                >
                  <Text
                    numberOfLines={1}
                    className={`text-sm font-medium ${
                      currentStreak > 3
                        ? 'text-[#3d362e] dark:text-white'
                        : 'text-[#6b6255] dark:text-[#a8a29e]'
                    }`}
                  >
                    {localName || (
                      <Text style={{ color: isDarkMode ? '#52525b' : '#d1d5db' }}>
                        {currT.addHabitPlaceholder}
                      </Text>
                    )}
                  </Text>
                </TouchableOpacity>
              )}
              <TouchableOpacity
                onPress={() => toggleHabitSettings(habit.id)}
                hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                className="ml-2 mb-1"
              >
                <Settings
                  size={14}
                  color={
                    (habit.notes && habit.notes.length > 0) ||
                    habit.showSettings ||
                    habit.target > 1
                      ? themeColor
                      : isDarkMode
                      ? '#52525b'
                      : '#e5e7eb'
                  }
                />
              </TouchableOpacity>
            </View>
            {/* Dashed underline */}
            <View className="w-full border-b border-dashed border-[#d1cdc7] dark:border-[#44403c] mt-0.5" />
          </View>

          {/* Right side: 7-day tracking circles */}
          <View className="flex-row justify-between pb-1 pl-2" style={{ width: 190 }}>
            {currT.daysOfWeek.map((_, dayIdx) => {
              const absoluteIndex = (currentWeek - 1) * 7 + dayIdx;
              // Hide circles beyond monthDays (week 5 may have fewer)
              if (absoluteIndex >= monthDays) {
                return <View key={dayIdx} style={{ width: 22, height: 22 }} />;
              }
              const currentProgress = habit.progress[absoluteIndex] ?? 0;
              const isShielded = habit.progress[absoluteIndex] === 'shield';
              const isCompleted = isShielded || currentProgress >= habit.target;
              const fillPercentage =
                habit.target > 1 &&
                !isCompleted &&
                currentProgress > 0 &&
                !isShielded
                  ? (currentProgress / habit.target) * 100
                  : 0;

              return (
                <TouchableOpacity
                  key={dayIdx}
                  onPress={() => toggleProgress(habit.id, dayIdx)}
                  hitSlop={{ top: 8, bottom: 8, left: 4, right: 4 }}
                  activeOpacity={0.6}
                  className="items-center justify-center overflow-hidden"
                  style={{
                    width: 22,
                    height: 22,
                    borderRadius: 11,
                    borderWidth: 2,
                    borderColor: isShielded
                      ? '#fb923c'
                      : isCompleted
                      ? themeColor
                      : isDarkMode
                      ? '#52525b'
                      : '#d1cdc7',
                    backgroundColor: isShielded
                      ? '#fb923c'
                      : isCompleted
                      ? themeColor
                      : isDarkMode
                      ? '#1c1917'
                      : '#fdfcfa',
                    ...(isCompleted && !isShielded
                      ? {
                          shadowColor: themeColor,
                          shadowOffset: { width: 0, height: 0 },
                          shadowOpacity: 0.3,
                          shadowRadius: 4,
                          elevation: 3,
                        }
                      : {}),
                  }}
                >
                  {isShielded && (
                    <Shield size={12} strokeWidth={3} color="#fff" />
                  )}
                  {isCompleted && !isShielded && (
                    <CheckCircle2 size={12} strokeWidth={4} color="#fff" />
                  )}
                  {fillPercentage > 0 && !isCompleted && (
                    <View
                      className="absolute bottom-0 w-full opacity-40"
                      style={{
                        height: `${fillPercentage}%`,
                        backgroundColor: themeColor,
                      }}
                    />
                  )}
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Settings Drawer */}
        {habit.showSettings && (
          <HabitSettingsDrawer
            habit={habit}
            currentWeek={currentWeek}
            availableShields={availableShields}
            currT={currT}
            isDarkMode={isDarkMode}
            lang={lang}
            draftNotes={draftNotes}
            handleDraftChange={handleDraftChange}
            addHabitNote={addHabitNote}
            deleteHabitNote={deleteHabitNote}
            changeTarget={changeTarget}
            handleUseShield={handleUseShield}
            reorderHabit={reorderHabit}
            habitIndex={habitIndex}
            habitsLength={habitsLength}
            deleteHabit={deleteHabit}
          />
        )}
      </View>
    </View>
  );
};

export default HabitRow;
