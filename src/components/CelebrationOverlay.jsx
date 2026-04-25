import React, { useEffect } from 'react';
import { View, Text, Modal } from 'react-native';
import { CheckCircle2 } from 'lucide-react-native';

const CelebrationOverlay = ({ visible, currT, isDarkMode }) => {
  return (
    <Modal transparent visible={visible} animationType="fade">
      <View className="flex-1 items-center justify-center bg-white/60 dark:bg-black/60">
        <View className="bg-white dark:bg-[#1c1917] px-8 py-6 rounded-3xl items-center border border-gray-100 dark:border-gray-800"
          style={{
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 10 },
            shadowOpacity: 0.25,
            shadowRadius: 20,
            elevation: 20,
          }}
        >
          <View className="relative mb-3">
            <CheckCircle2
              size={64}
              color={isDarkMode ? '#5ca09a' : '#76c2bc'}
              strokeWidth={1.5}
            />
          </View>
          <Text className="text-2xl font-black text-[#4a4238] dark:text-white tracking-tight">
            {currT.perfectDay}
          </Text>
          <Text className="text-sm text-gray-500 dark:text-gray-400 font-medium mt-1">
            {currT.unstoppable}
          </Text>
        </View>
      </View>
    </Modal>
  );
};

export default CelebrationOverlay;
