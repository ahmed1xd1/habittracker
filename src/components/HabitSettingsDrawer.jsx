import React from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert } from 'react-native';
import { Target, Shield, MessageSquare, Send, Trash2, ChevronUp, ChevronDown } from 'lucide-react-native';
import { weekThemes } from '../constants/themes';

const HabitSettingsDrawer = ({
  habit,
  currentWeek,
  availableShields,
  currT,
  isDarkMode,
  lang,
  draftNotes,
  handleDraftChange,
  addHabitNote,
  deleteHabitNote,
  changeTarget,
  handleUseShield,
  reorderHabit,
  habitIndex,
  habitsLength,
  deleteHabit,
}) => {
  const theme = weekThemes[currentWeek];
  const themeColor = isDarkMode ? theme.colorDark : theme.color;

  const confirmDelete = () => {
    const habitName = habit.name.trim() || (lang === 'ar' ? 'هذه العادة' : 'this habit');
    Alert.alert(
      lang === 'ar' ? '⚠️ حذف العادة' : '⚠️ Delete Habit',
      lang === 'ar'
        ? `ستُحذف عادة "${habitName}" مع جميع أيام الإنجاز والملاحظات المرتبطة بها بشكل نهائي.\n\nهذا الإجراء لا يمكن التراجع عنه.`
        : `"${habitName}" and ALL its progress, streaks, and notes will be permanently deleted.\n\nThis cannot be undone.`,
      [
        { text: lang === 'ar' ? 'إلغاء' : 'Cancel', style: 'cancel' },
        {
          text: lang === 'ar' ? 'نعم، احذف العادة' : 'Yes, Delete',
          style: 'destructive',
          onPress: () => deleteHabit(habit.id),
        },
      ]
    );
  };

  return (
    <View
      className="mt-2 bg-[#faf9f7] dark:bg-[#292524] border border-[#e0ddd8] dark:border-[#44403c] rounded-xl p-3"
      style={{
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
        elevation: 1,
      }}
    >
      {/* Goal + Shield Row */}
      <View className="flex-row flex-wrap items-center justify-between gap-3">
        {/* Goal controls */}
        <View className="flex-row items-center gap-3">
          <View className="flex-row items-center gap-1" style={{ width: 60 }}>
            <Target size={14} color={themeColor} />
            <Text className="text-xs font-semibold text-[#4a4238] dark:text-[#e7e5e4]">
              {currT.goal}
            </Text>
          </View>
          <View className="flex-row items-center bg-white dark:bg-[#1c1917] rounded-lg border border-[#e0ddd8] dark:border-[#44403c]"
            style={{
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 1 },
              shadowOpacity: 0.05,
              shadowRadius: 2,
              elevation: 1,
            }}
          >
            <TouchableOpacity
              onPress={() => changeTarget(habit.id, -1)}
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
              className="px-3 py-1"
            >
              <Text className="text-gray-500 font-bold text-base">-</Text>
            </TouchableOpacity>
            <Text className="text-sm font-bold text-[#4a4238] dark:text-white text-center" style={{ width: 24 }}>
              {habit.target}
            </Text>
            <TouchableOpacity
              onPress={() => changeTarget(habit.id, 1)}
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
              className="px-3 py-1"
            >
              <Text className="text-gray-500 font-bold text-base">+</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Shield button */}
        <TouchableOpacity
          onPress={() => handleUseShield(habit.id)}
          disabled={availableShields <= 0}
          activeOpacity={0.7}
          className={`flex-row items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg border flex-1 ${
            availableShields > 0
              ? 'bg-orange-50 dark:bg-orange-900/20 border-orange-200 dark:border-orange-800/50'
              : 'bg-gray-100 dark:bg-[#1c1917] border-gray-200 dark:border-[#44403c] opacity-50'
          }`}
        >
          <Shield
            size={12}
            color={
              availableShields > 0
                ? isDarkMode
                  ? '#fb923c'
                  : '#ea580c'
                : isDarkMode
                ? '#9ca3af'
                : '#9ca3af'
            }
          />
          <Text
            className={`text-xs font-bold ${
              availableShields > 0
                ? 'text-orange-600 dark:text-orange-400'
                : 'text-gray-400'
            }`}
          >
            {currT.protectStreak}
          </Text>
        </TouchableOpacity>

        {/* Reorder buttons */}
        <View style={{ flexDirection: 'row', gap: 6 }}>
          <TouchableOpacity
            onPress={() => reorderHabit(habit.id, 'up')}
            disabled={habitIndex === 0}
            style={{
              opacity: habitIndex === 0 ? 0.3 : 1,
              backgroundColor: isDarkMode ? '#292524' : '#f4f3f0',
              borderRadius: 8, padding: 6,
              borderWidth: 1, borderColor: isDarkMode ? '#44403c' : '#e0ddd8',
            }}
          >
            <ChevronUp size={14} color={isDarkMode ? '#a8a29e' : '#6b6255'} />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => reorderHabit(habit.id, 'down')}
            disabled={habitIndex === habitsLength - 1}
            style={{
              opacity: habitIndex === habitsLength - 1 ? 0.3 : 1,
              backgroundColor: isDarkMode ? '#292524' : '#f4f3f0',
              borderRadius: 8, padding: 6,
              borderWidth: 1, borderColor: isDarkMode ? '#44403c' : '#e0ddd8',
            }}
          >
            <ChevronDown size={14} color={isDarkMode ? '#a8a29e' : '#6b6255'} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Notes Section */}
      <View className="pt-2 mt-3 border-t border-dashed border-gray-200 dark:border-[#44403c]">
        <View className="flex-row items-center gap-1 mb-2">
          <MessageSquare size={14} color={themeColor} />
          <Text className="text-xs font-semibold text-[#4a4238] dark:text-[#e7e5e4]">
            {currT.notesJournal}
          </Text>
        </View>

        {/* Existing notes */}
        {habit.notes && habit.notes.length > 0 && (
          <View className="mb-2" style={{ maxHeight: 96 }}>
            {habit.notes.map((note) => (
              <View
                key={note.id}
                className="bg-white dark:bg-[#1c1917] border border-[#e0ddd8] dark:border-[#44403c] p-2 rounded-lg mb-2"
                style={{
                  shadowColor: '#000',
                  shadowOffset: { width: 0, height: 1 },
                  shadowOpacity: 0.03,
                  shadowRadius: 1,
                  elevation: 1,
                }}
              >
                <View className="flex-row justify-between items-center mb-1">
                  <Text className="text-[10px] font-bold text-gray-400 dark:text-gray-500">
                    {note.date}
                  </Text>
                  <TouchableOpacity
                    onPress={() => deleteHabitNote(habit.id, note.id)}
                    hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                  >
                    <Trash2 size={12} color={isDarkMode ? '#71717a' : '#d4d4d8'} />
                  </TouchableOpacity>
                </View>
                <Text className="text-xs text-[#6b6255] dark:text-[#a8a29e] leading-relaxed">
                  {note.text}
                </Text>
              </View>
            ))}
          </View>
        )}

        {/* Note input */}
        <View className="flex-row gap-2 items-end">
          <TextInput
            value={draftNotes[habit.id] || ''}
            onChangeText={(text) => handleDraftChange(habit.id, text)}
            placeholder={currT.writeNote}
            placeholderTextColor={isDarkMode ? '#52525b' : '#d1d5db'}
            multiline
            className="flex-1 bg-white dark:bg-[#1c1917] border border-[#e0ddd8] dark:border-[#44403c] text-xs p-2 text-[#6b6255] dark:text-[#a8a29e] rounded-lg"
            style={{
              minHeight: 40,
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 1 },
              shadowOpacity: 0.03,
              shadowRadius: 1,
              elevation: 1,
            }}
          />
          <TouchableOpacity
            onPress={() => addHabitNote(habit.id)}
            disabled={!draftNotes[habit.id] || draftNotes[habit.id].trim() === ''}
            activeOpacity={0.7}
            className="bg-[#3d362e] dark:bg-[#44403c] px-3 py-2 rounded-lg items-center justify-center"
            style={{
              height: 40,
              opacity: !draftNotes[habit.id] || draftNotes[habit.id].trim() === '' ? 0.5 : 1,
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 1 },
              shadowOpacity: 0.1,
              shadowRadius: 2,
              elevation: 1,
            }}
          >
            <Send
              size={14}
              color="#fff"
              style={lang === 'ar' ? { transform: [{ rotate: '180deg' }] } : {}}
            />
          </TouchableOpacity>
        </View>
      </View>

      {/* ── Delete Habit ── */}
      <TouchableOpacity
        onPress={confirmDelete}
        activeOpacity={0.7}
        style={{
          marginTop: 10,
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 6,
          paddingVertical: 10,
          borderRadius: 10,
          borderWidth: 1,
          borderColor: '#fecaca',
          backgroundColor: '#fef2f2',
        }}
      >
        <Trash2 size={14} color="#ef4444" />
        <Text style={{ fontSize: 12, fontWeight: '700', color: '#ef4444' }}>
          {lang === 'ar' ? 'حذف العادة وإنجازاتها' : 'Delete Habit & Progress'}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default HabitSettingsDrawer;
