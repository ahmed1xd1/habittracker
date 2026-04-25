import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { weekThemes, getWeekTheme } from '../constants/themes';

const WeekSelector = ({ currentWeek, setCurrentWeek, currT, isDarkMode, habits, monthDays = 30 }) => {
  const totalWeeks = monthDays > 28 ? 5 : 4;
  const weeks = Array.from({ length: totalWeeks }, (_, i) => i + 1);
  return (
    <View>
      {/* Week Buttons */}
      <View className="flex-row justify-between mb-6 gap-2">
        {weeks.map((weekNum) => {
          const isActive = currentWeek === weekNum;
          const theme = getWeekTheme(weekNum);
          return (
            <TouchableOpacity
              key={weekNum}
              onPress={() => setCurrentWeek(weekNum)}
              activeOpacity={0.7}
              className={`flex-1 py-1.5 rounded-lg border items-center ${
                isActive
                  ? 'border-transparent'
                  : 'border-gray-200 dark:border-[#44403c]'
              }`}
              style={
                isActive
                  ? {
                      backgroundColor: isDarkMode ? theme.colorDark : theme.color,
                      shadowColor: isDarkMode ? theme.colorDark : theme.color,
                      shadowOffset: { width: 0, height: 4 },
                      shadowOpacity: 0.3,
                      shadowRadius: 6,
                      elevation: 4,
                      transform: [{ translateY: -2 }],
                    }
                  : {}
              }
            >
              <Text
                className={`text-xs font-bold ${
                  isActive
                    ? 'text-white'
                    : 'text-gray-400 dark:text-gray-500'
                }`}
              >
                {currT.wk} {weekNum}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Day-of-week header row */}
      <View
        className="rounded-xl px-4 py-2 mb-6 flex-row justify-between items-center bg-white dark:bg-[#1c1917] border-2 border-dashed"
        style={{ borderColor: isDarkMode ? getWeekTheme(currentWeek).colorDark : getWeekTheme(currentWeek).color }}
      >
        <Text
          className="font-bold text-sm"
          style={{ color: isDarkMode ? getWeekTheme(currentWeek).colorDark : getWeekTheme(currentWeek).color }}
        >
          {currT.wk} {currentWeek}
        </Text>
        <View className="flex-row justify-between" style={{ width: 190 }}>
          {currT.daysOfWeek.map((day, idx) => {
            const absoluteIndex = (currentWeek - 1) * 7 + idx;
            // For week 5, only show valid days
            const isValidDay = absoluteIndex < monthDays;
            if (!isValidDay) return <View key={idx} style={{ width: 24 }} />;
            const isDayPerfect =
              habits.length > 0 &&
              habits.every(
                (h) =>
                  h.name.trim() === '' ||
                  (h.progress[absoluteIndex] ?? 0) >= h.target ||
                  h.progress[absoluteIndex] === 'shield'
              );

            return (
              <Text
                key={idx}
                className="text-[10px] font-bold text-center"
                style={{
                  width: 24,
                  color:
                    isDayPerfect && habits.length > 0
                      ? isDarkMode
                        ? getWeekTheme(currentWeek).colorDark
                        : getWeekTheme(currentWeek).color
                      : isDarkMode
                      ? '#6b7280'
                      : '#9ca3af',
                }}
              >
                {day}
              </Text>
            );
          })}
        </View>
      </View>
    </View>
  );
};

export default WeekSelector;
