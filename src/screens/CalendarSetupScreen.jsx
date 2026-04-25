import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const CALENDAR_MODE_KEY = '@routeen_calendar_mode';

const CalendarSetupScreen = ({ onDone }) => {
  const [selected, setSelected] = useState(null);

  const handleConfirm = async () => {
    if (!selected) return;
    await AsyncStorage.setItem(CALENDAR_MODE_KEY, selected);
    onDone(selected);
  };

  const options = [
    {
      id: 'hijri',
      emoji: '🌙',
      titleAr: 'التقويم الهجري',
      subtitleAr: 'محرم، صفر، ربيع الأول...',
      descAr: 'تتبع عاداتك بالشهور الإسلامية',
      titleEn: 'Hijri Calendar',
      subtitleEn: 'Muharram, Safar, Rabi I...',
      descEn: 'Track habits by Islamic months',
    },
    {
      id: 'gregorian',
      emoji: '📅',
      titleAr: 'التقويم الميلادي',
      subtitleAr: 'يناير، فبراير، مارس...',
      descAr: 'تتبع عاداتك بالشهور الميلادية',
      titleEn: 'Gregorian Calendar',
      subtitleEn: 'January, February, March...',
      descEn: 'Track habits by standard months',
    },
  ];

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#1c1917' }} edges={['top', 'left', 'right']}>
      <StatusBar barStyle="light-content" />
      <View style={{ flex: 1, paddingHorizontal: 24, justifyContent: 'center' }}>
        {/* Header */}
        <View style={{ alignItems: 'center', marginBottom: 40 }}>
          <Text style={{ fontSize: 36, marginBottom: 16 }}>🗓</Text>
          <Text style={{
            fontSize: 24, fontWeight: '900',
            color: '#e7e5e4', textAlign: 'center', marginBottom: 8,
          }}>
            كيف تريد تنظيم شهورك؟
          </Text>
          <Text style={{
            fontSize: 14, color: '#78716c',
            textAlign: 'center', lineHeight: 20,
          }}>
            اختر التقويم الذي تريد استخدامه لتتبع عاداتك{'\n'}يمكنك تغييره لاحقاً من الإعدادات
          </Text>
        </View>

        {/* Options */}
        <View style={{ gap: 14, marginBottom: 32 }}>
          {options.map((opt) => {
            const isSelected = selected === opt.id;
            return (
              <TouchableOpacity
                key={opt.id}
                onPress={() => setSelected(opt.id)}
                activeOpacity={0.8}
                style={{
                  borderRadius: 20,
                  padding: 20,
                  borderWidth: 2,
                  borderColor: isSelected ? '#daba6a' : '#292524',
                  backgroundColor: isSelected ? '#292524' : '#1c1917',
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 16,
                  transform: [{ scale: isSelected ? 1.02 : 1 }],
                }}
              >
                {/* Icon */}
                <View style={{
                  width: 56, height: 56,
                  borderRadius: 16,
                  backgroundColor: isSelected ? '#daba6a20' : '#292524',
                  alignItems: 'center', justifyContent: 'center',
                  borderWidth: 1,
                  borderColor: isSelected ? '#daba6a40' : '#44403c',
                }}>
                  <Text style={{ fontSize: 26 }}>{opt.emoji}</Text>
                </View>

                {/* Text */}
                <View style={{ flex: 1 }}>
                  <Text style={{
                    fontSize: 17, fontWeight: '800',
                    color: isSelected ? '#daba6a' : '#e7e5e4',
                    marginBottom: 4,
                  }}>
                    {opt.titleAr}
                  </Text>
                  <Text style={{
                    fontSize: 12, fontWeight: '600',
                    color: isSelected ? '#daba6a80' : '#78716c',
                    marginBottom: 2,
                  }}>
                    {opt.subtitleAr}
                  </Text>
                  <Text style={{
                    fontSize: 12, color: '#57534e',
                  }}>
                    {opt.descAr}
                  </Text>
                </View>

                {/* Checkmark */}
                <View style={{
                  width: 24, height: 24, borderRadius: 12,
                  borderWidth: 2,
                  borderColor: isSelected ? '#daba6a' : '#44403c',
                  backgroundColor: isSelected ? '#daba6a' : 'transparent',
                  alignItems: 'center', justifyContent: 'center',
                }}>
                  {isSelected && (
                    <Text style={{ color: '#1c1917', fontSize: 13, fontWeight: '900' }}>✓</Text>
                  )}
                </View>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Confirm Button */}
        <TouchableOpacity
          onPress={handleConfirm}
          disabled={!selected}
          activeOpacity={0.8}
          style={{
            backgroundColor: selected ? '#daba6a' : '#292524',
            paddingVertical: 16,
            borderRadius: 16,
            alignItems: 'center',
            opacity: selected ? 1 : 0.5,
          }}
        >
          <Text style={{
            fontSize: 16, fontWeight: '800',
            color: selected ? '#1c1917' : '#57534e',
          }}>
            {selected ? 'ابدأ روتينك 🚀' : 'اختر التقويم أولاً'}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default CalendarSetupScreen;
