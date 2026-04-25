import React, { useState, useEffect } from 'react';
import { View, Text, TextInput } from 'react-native';
import { Trophy, Shield, Zap, Award, TrendingUp } from 'lucide-react-native';
import { calculateStreak } from '../utils/helpers';

const StatsView = ({
  habits,
  weeklyProgress,
  availableShields,
  monthReflections,
  updateReflections,
  currT,
  isDarkMode,
}) => {
  const [localReflections, setLocalReflections] = useState(monthReflections || '');

  useEffect(() => {
    setLocalReflections(monthReflections || '');
  }, [monthReflections]);

  const handleBlur = () => {
    if (localReflections !== monthReflections) {
      updateReflections(localReflections);
    }
  };

  // Calculate average streak
  const namedHabits = habits.filter((h) => h.name.trim() !== '');
  const avgStreak =
    namedHabits.length > 0
      ? Math.round(
          namedHabits.reduce(
            (sum, h) => sum + calculateStreak(h.progress, h.target),
            0
          ) / namedHabits.length
        )
      : 0;

  return (
    <View>
      {/* Legacy Card */}
      <View
        className="rounded-2xl p-5 mb-6 overflow-hidden"
        style={{
          backgroundColor: isDarkMode ? '#1c1917' : '#3d362e',
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 6 },
          shadowOpacity: 0.2,
          shadowRadius: 12,
          elevation: 8,
        }}
      >
        {/* Background trophy */}
        <View className="absolute right-[-16px] bottom-[-16px] opacity-10">
          <Trophy size={100} color="#fff" />
        </View>

        <View className="flex-row justify-between items-start mb-1">
          <Text className="text-xl font-black text-white">{currT.yourLegacy}</Text>
          <View className="bg-orange-500/20 border border-orange-500/30 px-2 py-0.5 rounded flex-row items-center gap-1">
            <Shield size={10} color="#fdba74" />
            <Text className="text-[10px] font-bold text-orange-300">
              {availableShields} {currT.shieldsLeft}
            </Text>
          </View>
        </View>
        <Text className="text-xs text-gray-300 mb-4 opacity-90">
          {currT.consistency}
        </Text>

        <View className="flex-row gap-4">
          {/* Avg Streak */}
          <View
            className="flex-1 rounded-xl p-3"
            style={{
              backgroundColor: isDarkMode
                ? 'rgba(0,0,0,0.2)'
                : 'rgba(255,255,255,0.1)',
              borderWidth: 1,
              borderColor: isDarkMode
                ? 'rgba(255,255,255,0.05)'
                : 'rgba(255,255,255,0.1)',
            }}
          >
            <View className="flex-row items-center gap-2 mb-1">
              <Zap size={14} color="#fdba74" />
              <Text className="text-[10px] font-bold text-orange-300 uppercase tracking-wider">
                {currT.avgStreak}
              </Text>
            </View>
            <Text className="text-white">
              <Text className="text-2xl font-black">{avgStreak} </Text>
              <Text className="text-sm font-normal opacity-70">{currT.days}</Text>
            </Text>
          </View>

          {/* Completion */}
          <View
            className="flex-1 rounded-xl p-3"
            style={{
              backgroundColor: isDarkMode
                ? 'rgba(0,0,0,0.2)'
                : 'rgba(255,255,255,0.1)',
              borderWidth: 1,
              borderColor: isDarkMode
                ? 'rgba(255,255,255,0.05)'
                : 'rgba(255,255,255,0.1)',
            }}
          >
            <View className="flex-row items-center gap-2 mb-1">
              <Award size={14} color={isDarkMode ? '#5ca09a' : '#76c2bc'} />
              <Text
                className="text-[10px] font-bold uppercase tracking-wider"
                style={{ color: isDarkMode ? '#5ca09a' : '#76c2bc' }}
              >
                {currT.completion}
              </Text>
            </View>
            <Text className="text-white">
              <Text className="text-2xl font-black">{weeklyProgress}</Text>
              <Text className="text-sm font-normal opacity-70">%</Text>
            </Text>
          </View>
        </View>
      </View>

      {/* Reflections Section */}
      <View
        className="bg-[#faf9f7] dark:bg-[#1c1917] border border-[#e0ddd8] dark:border-[#44403c] rounded-2xl p-4 mb-6"
        style={{
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 1 },
          shadowOpacity: 0.05,
          shadowRadius: 2,
          elevation: 1,
        }}
      >
        <View className="flex-row items-center gap-2 mb-3">
          <Trophy size={16} color={isDarkMode ? '#5ca09a' : '#76c2bc'} />
          <Text className="text-sm font-bold text-[#4a4238] dark:text-[#e7e5e4]">
            {currT.reflectionsTitle}
          </Text>
        </View>
        <TextInput
          value={localReflections}
          onChangeText={setLocalReflections}
          onBlur={handleBlur}
          placeholder={currT.reflectionsPlaceholder}
          placeholderTextColor={isDarkMode ? '#52525b' : '#d1d5db'}
          multiline
          scrollEnabled={false}
          className="w-full bg-transparent text-sm text-[#6b6255] dark:text-[#a8a29e] p-2 rounded-lg"
          style={{ minHeight: 80 }}
        />
      </View>

      {/* Per-habit stats */}
      <View className="gap-4">
        {namedHabits.map((habit) => {
          const maxStreak = calculateStreak(habit.progress, habit.target);
          const totalCompletedDays = habit.progress.filter(
            (p) => p >= habit.target || p === 'shield'
          ).length;
          const completionRate = Math.round((totalCompletedDays / 28) * 100);

          return (
            <View
              key={habit.id}
              className="bg-white dark:bg-[#1c1917] border border-[#e0ddd8] dark:border-[#44403c] p-4 rounded-xl overflow-hidden"
              style={{
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.05,
                shadowRadius: 4,
                elevation: 2,
              }}
            >
              <View className="flex-row justify-between items-center mb-3">
                <View className="flex-col">
                  <Text className="font-bold text-[#4a4238] dark:text-[#e7e5e4] text-sm">
                    {habit.name}
                  </Text>
                  <View className="flex-row items-center gap-1 mt-0.5">
                    <TrendingUp size={10} color={isDarkMode ? '#6b7280' : '#9ca3af'} />
                    <Text className="text-[10px] font-semibold text-gray-400 dark:text-gray-500">
                      {currT.bestStreak} {maxStreak} 🔥
                    </Text>
                  </View>
                </View>
                <View className="bg-[#f4f3f0] dark:bg-[#292524] px-2 py-1 rounded-md">
                  <Text className="text-xs font-black text-[#4a4238] dark:text-[#e7e5e4]">
                    {completionRate}%
                  </Text>
                </View>
              </View>
              <View className="w-full bg-gray-100 dark:bg-[#292524] rounded-full h-2 overflow-hidden">
                <View
                  className="h-full rounded-full bg-[#c49a45] dark:bg-[#daba6a]"
                  style={{ width: `${completionRate}%` }}
                />
              </View>
            </View>
          );
        })}
      </View>
    </View>
  );
};

export default StatsView;
