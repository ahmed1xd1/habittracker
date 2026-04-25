import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Switch,
  Alert,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  ArrowRight,
  Moon,
  Sun,
  Globe,
  Bell,
  Plus,
  Trash2,
  Calendar,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react-native';
import { HIJRI_MONTHS_AR } from '../utils/translations';
import {
  getReminders,
  addReminder,
  removeReminder,
  requestNotifPermission,
  formatHour,
} from '../utils/notifications';

// ─── Reusable Section Header ──────────────────────────────
const SectionHeader = ({ title, isDarkMode }) => (
  <Text
    style={{
      fontSize: 11,
      fontWeight: '700',
      letterSpacing: 1,
      color: isDarkMode ? '#57534e' : '#a8a29e',
      marginBottom: 8,
      marginTop: 20,
      paddingHorizontal: 4,
    }}
  >
    {title.toUpperCase()}
  </Text>
);

// ─── Setting Row ──────────────────────────────────────────
const SettingRow = ({ icon, label, right, onPress, isDarkMode, danger }) => (
  <TouchableOpacity
    onPress={onPress}
    activeOpacity={onPress ? 0.6 : 1}
    style={{
      flexDirection: 'row',
      alignItems: 'center',
      paddingVertical: 13,
      paddingHorizontal: 16,
      backgroundColor: isDarkMode ? '#292524' : '#ffffff',
    }}
  >
    {icon && (
      <View
        style={{
          width: 32,
          height: 32,
          borderRadius: 8,
          backgroundColor: isDarkMode ? '#1c1917' : '#f4f3f0',
          alignItems: 'center',
          justifyContent: 'center',
          marginRight: 12,
        }}
      >
        {icon}
      </View>
    )}
    <Text
      style={{
        flex: 1,
        fontSize: 14,
        fontWeight: '600',
        color: danger ? '#ef4444' : isDarkMode ? '#e7e5e4' : '#3d362e',
      }}
    >
      {label}
    </Text>
    {right}
  </TouchableOpacity>
);

// ─── Main Screen ──────────────────────────────────────────
const SettingsScreen = ({
  onBack,
  isDarkMode,
  setIsDarkMode,
  lang,
  setLang,
  monthName,
  monthDays,
  setMonthDays,
  calendarMode,
  setCalendarMode,
  availableMonths,
  handleSelectMonth,
  startNewMonth,
  currT,
}) => {
  const [reminders, setReminders] = useState([]);
  const [addingHour, setAddingHour] = useState(20);
  const [addingMinute, setAddingMinute] = useState(0);
  const [showHourPicker, setShowHourPicker] = useState(false);

  const bg = isDarkMode ? '#1c1917' : '#f4f3f0';
  const cardBg = isDarkMode ? '#292524' : '#ffffff';
  const borderColor = isDarkMode ? '#44403c' : '#f0eeeb';
  const textPrimary = isDarkMode ? '#e7e5e4' : '#3d362e';
  const textSecondary = isDarkMode ? '#a8a29e' : '#6b6255';
  const accent = '#c49a45';
  const accentDark = '#daba6a';
  const accentColor = isDarkMode ? accentDark : accent;

  useEffect(() => {
    getReminders().then(setReminders);
  }, []);

  const handleAddReminder = useCallback(async () => {
    const granted = await requestNotifPermission();
    if (!granted) {
      Alert.alert(
        lang === 'ar' ? 'تعذّر الوصول' : 'Permission Denied',
        lang === 'ar'
          ? 'فعّل إذن الإشعارات من إعدادات الجهاز'
          : 'Enable notifications in device settings'
      );
      return;
    }
    const updated = await addReminder(addingHour, addingMinute);
    setReminders(updated);
    setShowHourPicker(false);
  }, [addingHour, addingMinute, lang]);

  const handleRemoveReminder = useCallback(async (id) => {
    const updated = await removeReminder(id);
    setReminders(updated);
  }, []);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: bg }} edges={['top', 'left', 'right']}>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />

      {/* Header */}
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          paddingHorizontal: 16,
          paddingVertical: 12,
          borderBottomWidth: 1,
          borderBottomColor: borderColor,
          backgroundColor: cardBg,
        }}
      >
        <TouchableOpacity
          onPress={onBack}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          style={{ marginRight: 12 }}
        >
          <ArrowRight size={20} color={textSecondary} />
        </TouchableOpacity>
        <Text style={{ fontSize: 17, fontWeight: '800', color: textPrimary, flex: 1 }}>
          {lang === 'ar' ? 'الإعدادات' : 'Settings'}
        </Text>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 40 }}
      >
        {/* ── APPEARANCE ── */}
        <SectionHeader
          title={lang === 'ar' ? 'المظهر' : 'Appearance'}
          isDarkMode={isDarkMode}
        />
        <View style={{ borderRadius: 14, overflow: 'hidden', borderWidth: 1, borderColor }}>
          <SettingRow
            isDarkMode={isDarkMode}
            icon={isDarkMode
              ? <Sun size={16} color={accentColor} />
              : <Moon size={16} color={textSecondary} />}
            label={currT.darkMode}
            right={
              <Switch
                value={isDarkMode}
                onValueChange={setIsDarkMode}
                trackColor={{ false: '#d4d4d8', true: '#c49a45' }}
                thumbColor="#fff"
              />
            }
          />
          <View style={{ height: 1, backgroundColor: borderColor, marginLeft: 60 }} />
          <SettingRow
            isDarkMode={isDarkMode}
            icon={<Globe size={16} color="#3b82f6" />}
            label={currT.language}
            right={
              <TouchableOpacity
                onPress={() => setLang(lang === 'ar' ? 'en' : 'ar')}
                style={{
                  backgroundColor: isDarkMode ? '#1c1917' : '#f4f3f0',
                  paddingHorizontal: 12,
                  paddingVertical: 5,
                  borderRadius: 20,
                  borderWidth: 1,
                  borderColor,
                }}
              >
                <Text style={{ fontSize: 12, fontWeight: '700', color: textSecondary }}>
                  {lang === 'ar' ? 'English' : 'عربي'}
                </Text>
              </TouchableOpacity>
            }
          />
        </View>

        {/* ── CALENDAR TYPE ── */}
        <SectionHeader
          title={lang === 'ar' ? 'نوع التقويم' : 'Calendar Type'}
          isDarkMode={isDarkMode}
        />
        <View style={{ borderRadius: 14, overflow: 'hidden', borderWidth: 1, borderColor, backgroundColor: cardBg }}>
          {[
            { id: 'hijri', emoji: '🌙', labelAr: 'هجري', labelEn: 'Hijri' },
            { id: 'gregorian', emoji: '📅', labelAr: 'ميلادي', labelEn: 'Gregorian' },
          ].map((opt, i) => (
            <View key={opt.id}>
              <TouchableOpacity
                onPress={() => setCalendarMode(opt.id)}
                style={{
                  flexDirection: 'row', alignItems: 'center',
                  paddingVertical: 13, paddingHorizontal: 16,
                }}
              >
                <View style={{
                  width: 32, height: 32, borderRadius: 8,
                  backgroundColor: isDarkMode ? '#1c1917' : '#f4f3f0',
                  alignItems: 'center', justifyContent: 'center', marginRight: 12,
                }}>
                  <Text style={{ fontSize: 16 }}>{opt.emoji}</Text>
                </View>
                <Text style={{ flex: 1, fontSize: 14, fontWeight: '600', color: textPrimary }}>
                  {lang === 'ar' ? opt.labelAr : opt.labelEn}
                </Text>
                <View style={{
                  width: 22, height: 22, borderRadius: 11,
                  borderWidth: 2,
                  borderColor: calendarMode === opt.id ? accentColor : (isDarkMode ? '#44403c' : '#d1d5db'),
                  backgroundColor: calendarMode === opt.id ? accentColor : 'transparent',
                  alignItems: 'center', justifyContent: 'center',
                }}>
                  {calendarMode === opt.id && (
                    <Text style={{ color: isDarkMode ? '#1c1917' : '#fff', fontSize: 11, fontWeight: '900' }}>✓</Text>
                  )}
                </View>
              </TouchableOpacity>
              {i === 0 && <View style={{ height: 1, backgroundColor: borderColor, marginLeft: 60 }} />}
            </View>
          ))}
        </View>

        {/* ── HIJRI MONTH ── */}
        <SectionHeader
          title={lang === 'ar' ? (calendarMode === 'hijri' ? 'الشهر الهجري' : 'الشهر الميلادي') : (calendarMode === 'hijri' ? 'Hijri Month' : 'Gregorian Month')}
          isDarkMode={isDarkMode}
        />
        <View
          style={{
            borderRadius: 14,
            overflow: 'hidden',
            borderWidth: 1,
            borderColor,
            backgroundColor: cardBg,
            padding: 14,
          }}
        >
          {/* Month Grid */}
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 14 }}>
            {(availableMonths || []).map((month) => {
              const isActive = monthName === month;
              return (
                <TouchableOpacity
                  key={month}
                  onPress={() => handleSelectMonth(month)}
                  activeOpacity={0.7}
                  style={{
                    width: '30%',
                    paddingVertical: 9,
                    borderRadius: 10,
                    alignItems: 'center',
                    backgroundColor: isActive
                      ? accentColor
                      : isDarkMode ? '#1c1917' : '#f4f3f0',
                    borderWidth: 1,
                    borderColor: isActive ? 'transparent' : borderColor,
                  }}
                >
                  <Text
                    numberOfLines={1}
                    style={{
                      fontSize: 11,
                      fontWeight: '700',
                      color: isActive ? (isDarkMode ? '#1c1917' : '#fff') : textSecondary,
                    }}
                  >
                    {month}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          {/* Month Days */}
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              borderTopWidth: 1,
              borderTopColor: borderColor,
              paddingTop: 12,
              gap: 8,
            }}
          >
            <Calendar size={14} color={textSecondary} />
            <Text style={{ fontSize: 12, fontWeight: '600', color: textSecondary, flex: 1 }}>
              {lang === 'ar' ? 'أيام الشهر' : 'Month Days'}
            </Text>
            <View style={{ flexDirection: 'row', gap: 8 }}>
              {[29, 30].map((d) => (
                <TouchableOpacity
                  key={d}
                  onPress={() => setMonthDays(d)}
                  style={{
                    paddingVertical: 5,
                    paddingHorizontal: 16,
                    borderRadius: 20,
                    backgroundColor: monthDays === d ? accentColor : isDarkMode ? '#1c1917' : '#f4f3f0',
                    borderWidth: 1,
                    borderColor: monthDays === d ? 'transparent' : borderColor,
                  }}
                >
                  <Text
                    style={{
                      fontSize: 13,
                      fontWeight: '700',
                      color: monthDays === d ? (isDarkMode ? '#1c1917' : '#fff') : textSecondary,
                    }}
                  >
                    {d}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </View>

        {/* ── REMINDERS ── */}
        <SectionHeader
          title={lang === 'ar' ? 'التذكيرات اليومية' : 'Daily Reminders'}
          isDarkMode={isDarkMode}
        />
        <View style={{ borderRadius: 14, overflow: 'hidden', borderWidth: 1, borderColor, backgroundColor: cardBg }}>
          {reminders.length === 0 && (
            <View style={{ padding: 20, alignItems: 'center' }}>
              <Bell size={28} color={isDarkMode ? '#44403c' : '#e5e7eb'} style={{ marginBottom: 8 }} />
              <Text style={{ fontSize: 13, color: textSecondary, textAlign: 'center' }}>
                {lang === 'ar' ? 'لا توجد تذكيرات بعد' : 'No reminders yet'}
              </Text>
            </View>
          )}
          {reminders.map((r, i) => (
            <View key={r.id}>
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  paddingVertical: 13,
                  paddingHorizontal: 16,
                }}
              >
                <View
                  style={{
                    width: 32,
                    height: 32,
                    borderRadius: 8,
                    backgroundColor: isDarkMode ? '#1c1917' : '#f4f3f0',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginRight: 12,
                  }}
                >
                  <Bell size={16} color={accentColor} />
                </View>
                <Text style={{ flex: 1, fontSize: 15, fontWeight: '700', color: accentColor }}>
                  {formatHour(r.hour, r.minute)}
                </Text>
                <TouchableOpacity
                  onPress={() => handleRemoveReminder(r.id)}
                  hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                >
                  <Trash2 size={16} color={isDarkMode ? '#57534e' : '#d4d4d8'} />
                </TouchableOpacity>
              </View>
              {i < reminders.length - 1 && (
                <View style={{ height: 1, backgroundColor: borderColor, marginLeft: 60 }} />
              )}
            </View>
          ))}

          {/* Add Reminder */}
          <View style={{ borderTopWidth: 1, borderTopColor: borderColor, padding: 12 }}>
            {showHourPicker ? (
              <View>
                <Text style={{ fontSize: 12, fontWeight: '600', color: textSecondary, marginBottom: 10, textAlign: 'center' }}>
                  {lang === 'ar' ? 'اختر الوقت' : 'Pick a time'}
                </Text>

                {/* Hour + Minute Picker */}
                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, marginBottom: 14 }}>
                  {/* Hour */}
                  <View style={{ alignItems: 'center' }}>
                    <Text style={{ fontSize: 10, color: textSecondary, marginBottom: 4, fontWeight: '600' }}>
                      {lang === 'ar' ? 'الساعة' : 'Hour'}
                    </Text>
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                      <TouchableOpacity onPress={() => setAddingHour((h) => (h > 0 ? h - 1 : 23))} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
                        <ChevronLeft size={20} color={textSecondary} />
                      </TouchableOpacity>
                      <Text style={{ fontSize: 26, fontWeight: '900', color: accentColor, minWidth: 50, textAlign: 'center' }}>
                        {addingHour > 12 ? addingHour - 12 : addingHour === 0 ? 12 : addingHour}
                      </Text>
                      <TouchableOpacity onPress={() => setAddingHour((h) => (h < 23 ? h + 1 : 0))} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
                        <ChevronRight size={20} color={textSecondary} />
                      </TouchableOpacity>
                    </View>
                  </View>

                  <Text style={{ fontSize: 28, fontWeight: '900', color: textSecondary, marginTop: 14 }}>:</Text>

                  {/* Minute */}
                  <View style={{ alignItems: 'center' }}>
                    <Text style={{ fontSize: 10, color: textSecondary, marginBottom: 4, fontWeight: '600' }}>
                      {lang === 'ar' ? 'الدقيقة' : 'Minute'}
                    </Text>
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                      <TouchableOpacity onPress={() => setAddingMinute((m) => m === 0 ? 45 : m - 15)} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
                        <ChevronLeft size={20} color={textSecondary} />
                      </TouchableOpacity>
                      <Text style={{ fontSize: 26, fontWeight: '900', color: accentColor, minWidth: 40, textAlign: 'center' }}>
                        {String(addingMinute).padStart(2, '0')}
                      </Text>
                      <TouchableOpacity onPress={() => setAddingMinute((m) => m === 45 ? 0 : m + 15)} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
                        <ChevronRight size={20} color={textSecondary} />
                      </TouchableOpacity>
                    </View>
                  </View>

                  {/* AM/PM */}
                  <View style={{ alignItems: 'center', marginTop: 14 }}>
                    <Text style={{ fontSize: 18, fontWeight: '800', color: textSecondary }}>
                      {addingHour >= 12 ? 'م' : 'ص'}
                    </Text>
                  </View>
                </View>

                {/* Quick presets */}
                <Text style={{ fontSize: 10, color: textSecondary, marginBottom: 6, textAlign: 'center', fontWeight: '600' }}>
                  {lang === 'ar' ? 'أوقات مقترحة' : 'Quick pick'}
                </Text>
                <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginBottom: 14, justifyContent: 'center' }}>
                  {[
                    { h: 6, m: 0 }, { h: 7, m: 0 }, { h: 8, m: 0 }, { h: 9, m: 0 },
                    { h: 12, m: 0 }, { h: 15, m: 0 }, { h: 18, m: 0 },
                    { h: 20, m: 0 }, { h: 20, m: 30 }, { h: 21, m: 0 }, { h: 22, m: 0 },
                  ].map(({ h, m }) => {
                    const isSelected = addingHour === h && addingMinute === m;
                    return (
                      <TouchableOpacity
                        key={`${h}:${m}`}
                        onPress={() => { setAddingHour(h); setAddingMinute(m); }}
                        style={{
                          paddingVertical: 4, paddingHorizontal: 10, borderRadius: 20,
                          backgroundColor: isSelected ? accentColor : isDarkMode ? '#1c1917' : '#f4f3f0',
                          borderWidth: 1, borderColor: isSelected ? 'transparent' : borderColor,
                        }}
                      >
                        <Text style={{ fontSize: 11, fontWeight: '700', color: isSelected ? (isDarkMode ? '#1c1917' : '#fff') : textSecondary }}>
                          {formatHour(h, m)}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>

                <View style={{ flexDirection: 'row', gap: 8 }}>
                  <TouchableOpacity
                    onPress={() => setShowHourPicker(false)}
                    style={{ flex: 1, padding: 11, borderRadius: 10, borderWidth: 1, borderColor, alignItems: 'center' }}
                  >
                    <Text style={{ fontSize: 13, fontWeight: '600', color: textSecondary }}>
                      {lang === 'ar' ? 'إلغاء' : 'Cancel'}
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={handleAddReminder}
                    style={{ flex: 2, padding: 11, borderRadius: 10, backgroundColor: accentColor, alignItems: 'center' }}
                  >
                    <Text style={{ fontSize: 13, fontWeight: '700', color: isDarkMode ? '#1c1917' : '#fff' }}>
                      {lang === 'ar' ? `إضافة ${formatHour(addingHour, addingMinute)}` : `Add ${formatHour(addingHour, addingMinute)}`}
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            ) : (
              <TouchableOpacity
                onPress={() => setShowHourPicker(true)}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 8,
                  paddingVertical: 10,
                  borderRadius: 10,
                  borderWidth: 1.5,
                  borderStyle: 'dashed',
                  borderColor: isDarkMode ? '#44403c' : '#d1cdc7',
                }}
              >
                <Plus size={16} color={textSecondary} />
                <Text style={{ fontSize: 13, fontWeight: '600', color: textSecondary }}>
                  {lang === 'ar' ? 'إضافة تذكير' : 'Add Reminder'}
                </Text>
              </TouchableOpacity>
            )}
          </View>
        </View>

        {/* ── NEW MONTH ── */}
        <SectionHeader
          title={lang === 'ar' ? 'الشهر' : 'Month'}
          isDarkMode={isDarkMode}
        />
        <View style={{ borderRadius: 14, overflow: 'hidden', borderWidth: 1, borderColor }}>
          <SettingRow
            isDarkMode={isDarkMode}
            icon={<Plus size={16} color="#22c55e" />}
            label={currT.newMonth}
            onPress={() => {
              Alert.alert(
                lang === 'ar' ? 'بدء شهر جديد' : 'Start New Month',
                lang === 'ar'
                  ? 'هل تريد الانتقال للشهر التالي؟'
                  : 'Move to the next Hijri month?',
                [
                  { text: lang === 'ar' ? 'إلغاء' : 'Cancel', style: 'cancel' },
                  {
                    text: lang === 'ar' ? 'تأكيد' : 'Confirm',
                    onPress: () => { startNewMonth(); onBack(); },
                  },
                ]
              );
            }}
            right={<ChevronRight size={16} color={isDarkMode ? '#57534e' : '#d1d5db'} />}
          />
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

export default SettingsScreen;
