import React from 'react';
import { View, Text } from 'react-native';
import { Moon as MoonIcon, Shield } from 'lucide-react-native';
import { getGregorianDate, getHijriDate } from '../utils/helpers';

const StatsDashboard = ({ lang, weeklyProgress, availableShields, currT, isDarkMode, calendarMode }) => {
  const primaryDate   = calendarMode === 'gregorian' ? getGregorianDate(lang) : getHijriDate(lang);
  const secondaryDate = calendarMode === 'gregorian' ? getHijriDate(lang)     : getGregorianDate(lang);
  const showMoon = calendarMode !== 'gregorian';

  return (
    <View
      className="mb-6 bg-[#faf9f7] dark:bg-[#292524] rounded-2xl p-4 border border-[#e0ddd8] dark:border-[#44403c] flex-row items-center justify-between overflow-hidden"
      style={{
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 1,
      }}
    >
      {/* Decorative gradient circle */}
      <View
        className="absolute top-0 right-0 w-32 h-32 rounded-full opacity-20"
        style={{
          backgroundColor: isDarkMode ? 'rgba(255,255,255,0.05)' : 'rgba(255,255,255,0.4)',
          right: -40,
          top: -40,
        }}
      />

      {/* Left: Dates */}
      <View className="flex-col z-10" style={{ width: '50%' }}>
        <Text className="text-sm font-black text-[#3d362e] dark:text-white">
          {primaryDate}
        </Text>
        <View className="flex-row items-center gap-1 mt-0.5">
          {showMoon && <MoonIcon size={10} color={isDarkMode ? '#5ca09a' : '#76c2bc'} fill={isDarkMode ? '#5ca09a' : '#76c2bc'} />}
          {!showMoon && <Text style={{ fontSize: 10 }}>🗓</Text>}
          <Text className="text-[11px] font-bold text-[#76c2bc] dark:text-[#5ca09a]">
            {secondaryDate}
          </Text>
        </View>
      </View>

      {/* Right: Progress & Shields */}
      <View className="flex-col items-end z-10" style={{ width: '50%' }}>
        <View className="flex-row items-center gap-2 mb-2 justify-end w-full">
          <Text className="text-sm font-black text-[#3d362e] dark:text-white">
            {weeklyProgress}%
          </Text>
          <View className="bg-orange-50 dark:bg-orange-900/20 border border-orange-100 dark:border-orange-800/30 px-1.5 py-0.5 rounded-md flex-row items-center gap-1">
            <Shield size={12} color={isDarkMode ? '#f97316' : '#fb923c'} />
            <Text className="text-[10px] font-black text-orange-600 dark:text-orange-400">
              {availableShields}
            </Text>
          </View>
        </View>
        <View className="w-full h-2 bg-gray-200 dark:bg-[#44403c] rounded-full overflow-hidden">
          <View
            className="h-full rounded-full bg-[#3d362e] dark:bg-white"
            style={{ width: `${weeklyProgress}%` }}
          />
        </View>
      </View>
    </View>
  );
};

export default StatsDashboard;
