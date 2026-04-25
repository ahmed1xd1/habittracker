import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Sparkles, Settings } from 'lucide-react-native';

const Header = ({
  currT,
  monthName,
  activeTab,
  setActiveTab,
  onOpenSettings,
  showHistoryMenu,
  isDarkMode,
}) => {
  return (
    <View className="pt-2 px-6 pb-4">
      {/* Top row: Logo + Capsule button */}
      <View className="flex-row justify-between items-center mb-6">
        {/* Logo */}
        <View className="flex-row items-center gap-1.5 shrink-0">
          <Sparkles size={20} color={isDarkMode ? '#daba6a' : '#c49a45'} />
          <Text
            className="text-3xl font-black tracking-tight text-[#3d362e] dark:text-white leading-none"
            style={{ fontWeight: '900' }}
          >
            روتين
          </Text>
        </View>

        {/* Capsule Button */}
        <TouchableOpacity
          onPress={onOpenSettings}
          activeOpacity={0.7}
          className="flex-row items-center gap-3 bg-[#faf9f7] dark:bg-[#292524] pl-4 pr-1.5 py-1.5 rounded-[20px] border border-[#e0ddd8] dark:border-[#44403c]"
          style={{
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.05,
            shadowRadius: 4,
            elevation: 2,
          }}
        >
          <View className="flex-col items-start justify-center">
            <Text className="text-[9px] font-bold text-gray-400 uppercase tracking-widest leading-none mb-1">
              {currT.monthName}
            </Text>
            <Text
              className="text-sm font-black text-[#c49a45] dark:text-[#daba6a] leading-none"
              numberOfLines={1}
              style={{ maxWidth: 70 }}
            >
              {monthName}
            </Text>
          </View>
          <View className="bg-white dark:bg-[#1c1917] p-2 rounded-xl border border-gray-100 dark:border-[#44403c]"
            style={{
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 1 },
              shadowOpacity: 0.05,
              shadowRadius: 2,
              elevation: 1,
            }}
          >
            <Settings
              size={16}
              color={isDarkMode ? '#9ca3af' : '#6b7280'}
            />
          </View>
        </TouchableOpacity>
      </View>

      {/* iOS-style Segmented Control Tabs */}
      <View className="bg-[#faf9f7] dark:bg-[#292524] p-1.5 rounded-2xl flex-row border border-[#e0ddd8] dark:border-[#44403c]">
        <TouchableOpacity
          onPress={() => setActiveTab('habits')}
          activeOpacity={0.7}
          className={`flex-1 items-center justify-center py-2 rounded-xl ${
            activeTab === 'habits'
              ? 'bg-white dark:bg-[#44403c] border border-gray-100 dark:border-transparent'
              : ''
          }`}
          style={
            activeTab === 'habits'
              ? {
                  shadowColor: '#000',
                  shadowOffset: { width: 0, height: 1 },
                  shadowOpacity: 0.05,
                  shadowRadius: 2,
                  elevation: 1,
                }
              : {}
          }
        >
          <Text
            className={`text-sm font-bold ${
              activeTab === 'habits'
                ? 'text-[#3d362e] dark:text-white'
                : 'text-gray-400 dark:text-gray-500'
            }`}
          >
            {currT.tracker}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => setActiveTab('stats')}
          activeOpacity={0.7}
          className={`flex-1 items-center justify-center py-2 rounded-xl ${
            activeTab === 'stats'
              ? 'bg-white dark:bg-[#44403c] border border-gray-100 dark:border-transparent'
              : ''
          }`}
          style={
            activeTab === 'stats'
              ? {
                  shadowColor: '#000',
                  shadowOffset: { width: 0, height: 1 },
                  shadowOpacity: 0.05,
                  shadowRadius: 2,
                  elevation: 1,
                }
              : {}
          }
        >
          <Text
            className={`text-sm font-bold ${
              activeTab === 'stats'
                ? 'text-[#3d362e] dark:text-white'
                : 'text-gray-400 dark:text-gray-500'
            }`}
          >
            {currT.insights}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Header;
