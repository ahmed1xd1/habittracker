import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Dimensions,
  ScrollView,
  Animated,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const { width } = Dimensions.get('window');
const ONBOARDING_KEY = '@routeen_onboarded';

const slides = [
  {
    emoji: '🌙',
    titleAr: 'أهلاً بك في روتين',
    titleEn: 'Welcome to Routeen',
    descAr: 'رفيقك اليومي لبناء العادات الحسنة والمحافظة عليها طوال الشهر الهجري',
    descEn: 'Your daily companion for building and maintaining good habits throughout the Hijri month',
    bg: '#1c1917',
    accent: '#daba6a',
  },
  {
    emoji: '📿',
    titleAr: 'تتبّع عاداتك يوماً بيوم',
    titleEn: 'Track Daily Habits',
    descAr: 'أضف عاداتك وحدد هدفك اليومي. كل يوم تُكمل فيه هدفك يُضيف حلقة في سلسلة نجاحك',
    descEn: 'Add habits and set your daily goal. Each completed day adds a link to your streak chain',
    bg: '#1c1917',
    accent: '#daba6a',
  },
  {
    emoji: '🛡️',
    titleAr: 'دروع تحمي استمراريتك',
    titleEn: 'Shields Protect Your Streak',
    descAr: 'لكل شهر ٣ دروع. استخدمها في الأيام الصعبة لتحمي سلسلتك وتواصل رحلتك',
    descEn: 'Each month has 3 shields. Use them on hard days to protect your streak and continue your journey',
    bg: '#1c1917',
    accent: '#fb923c',
  },
];

export const ONBOARDING_KEY_EXPORT = ONBOARDING_KEY;

const OnboardingScreen = ({ onDone }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollRef = useRef(null);
  const fadeAnim = useRef(new Animated.Value(1)).current;

  const goTo = (index) => {
    Animated.sequence([
      Animated.timing(fadeAnim, { toValue: 0, duration: 150, useNativeDriver: true }),
      Animated.timing(fadeAnim, { toValue: 1, duration: 250, useNativeDriver: true }),
    ]).start();
    setCurrentIndex(index);
  };

  const handleNext = () => {
    if (currentIndex < slides.length - 1) {
      goTo(currentIndex + 1);
    } else {
      handleDone();
    }
  };

  const handleDone = async () => {
    await AsyncStorage.setItem(ONBOARDING_KEY, 'true');
    onDone();
  };

  const slide = slides[currentIndex];
  const isLast = currentIndex === slides.length - 1;

  return (
    <View style={{ flex: 1, backgroundColor: slide.bg }}>
      {/* Skip */}
      {!isLast && (
        <TouchableOpacity
          onPress={handleDone}
          style={{ position: 'absolute', top: 56, right: 24, zIndex: 10 }}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Text style={{ color: '#78716c', fontSize: 13 }}>تخطى</Text>
        </TouchableOpacity>
      )}

      {/* Content */}
      <Animated.View
        style={{
          flex: 1,
          alignItems: 'center',
          justifyContent: 'center',
          paddingHorizontal: 36,
          opacity: fadeAnim,
        }}
      >
        {/* Emoji / Icon */}
        <View
          style={{
            width: 120,
            height: 120,
            borderRadius: 60,
            backgroundColor: '#292524',
            borderWidth: 1,
            borderColor: '#44403c',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: 40,
            shadowColor: slide.accent,
            shadowOffset: { width: 0, height: 0 },
            shadowOpacity: 0.3,
            shadowRadius: 20,
            elevation: 8,
          }}
        >
          <Text style={{ fontSize: 52 }}>{slide.emoji}</Text>
        </View>

        {/* Title */}
        <Text
          style={{
            fontSize: 26,
            fontWeight: '800',
            color: slide.accent,
            textAlign: 'center',
            marginBottom: 16,
            letterSpacing: 0.3,
          }}
        >
          {slide.titleAr}
        </Text>

        {/* Description */}
        <Text
          style={{
            fontSize: 15,
            color: '#a8a29e',
            textAlign: 'center',
            lineHeight: 26,
          }}
        >
          {slide.descAr}
        </Text>
      </Animated.View>

      {/* Bottom area */}
      <View style={{ paddingHorizontal: 32, paddingBottom: 52 }}>
        {/* Dots */}
        <View style={{ flexDirection: 'row', justifyContent: 'center', gap: 8, marginBottom: 28 }}>
          {slides.map((_, i) => (
            <TouchableOpacity key={i} onPress={() => goTo(i)}>
              <View
                style={{
                  width: i === currentIndex ? 24 : 8,
                  height: 8,
                  borderRadius: 4,
                  backgroundColor: i === currentIndex ? slide.accent : '#44403c',
                  transition: 'width 0.3s',
                }}
              />
            </TouchableOpacity>
          ))}
        </View>

        {/* CTA Button */}
        <TouchableOpacity
          onPress={handleNext}
          activeOpacity={0.85}
          style={{
            backgroundColor: slide.accent,
            borderRadius: 16,
            paddingVertical: 16,
            alignItems: 'center',
            shadowColor: slide.accent,
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.4,
            shadowRadius: 12,
            elevation: 6,
          }}
        >
          <Text
            style={{
              fontSize: 16,
              fontWeight: '800',
              color: '#1c1917',
              letterSpacing: 0.5,
            }}
          >
            {isLast ? 'ابدأ رحلتك 🌟' : 'التالي'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default OnboardingScreen;
