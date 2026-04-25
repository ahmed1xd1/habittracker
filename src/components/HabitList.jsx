import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Plus } from 'lucide-react-native';
import HabitRow from './HabitRow';

const HabitList = ({
  habits,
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
  addEmptyHabitRow,
  handleDraftChange,
  addHabitNote,
  deleteHabitNote,
  reorderHabit,
}) => {
  return (
    <View>
      {habits.map((habit, index) => (
        <HabitRow
          key={habit.id}
          habit={habit}
          habitIndex={index}
          habitsLength={habits.length}
          currentWeek={currentWeek}
          monthDays={monthDays}
          availableShields={availableShields}
          currT={currT}
          isDarkMode={isDarkMode}
          lang={lang}
          draftNotes={draftNotes}
          toggleProgress={toggleProgress}
          handleUseShield={handleUseShield}
          updateHabitName={updateHabitName}
          toggleHabitSettings={toggleHabitSettings}
          changeTarget={changeTarget}
          deleteHabit={deleteHabit}
          handleDraftChange={handleDraftChange}
          addHabitNote={addHabitNote}
          deleteHabitNote={deleteHabitNote}
          reorderHabit={reorderHabit}
        />
      ))}



      {/* Empty state */}
      {habits.length === 0 && (
        <View className="items-center py-10 mb-2">
          <Text style={{ fontSize: 40, marginBottom: 12 }}>🌱</Text>
          <Text className="text-base font-bold text-[#6b6255] dark:text-[#a8a29e] mb-1">
            {lang === 'ar' ? 'لا توجد عادات بعد' : 'No habits yet'}
          </Text>
          <Text className="text-xs text-[#a8a29e] dark:text-[#57534e] text-center px-8">
            {lang === 'ar'
              ? 'ابدأ باضافة عادة جديدة لتتبع تقدمك'
              : 'Add your first habit to start tracking'}
          </Text>
        </View>
      )}

      {/* Add New Habit Button */}
      <TouchableOpacity
        onPress={addEmptyHabitRow}
        activeOpacity={0.7}
        className="mt-2 flex-row items-center justify-center gap-2 py-3 rounded-xl border border-dashed border-[#d1cdc7] dark:border-[#44403c] bg-[#f4f3f0] dark:bg-[#1c1917]"
      >
        <Plus size={18} color={isDarkMode ? '#a8a29e' : '#8c8273'} />
        <Text className="text-sm font-bold text-[#8c8273] dark:text-[#a8a29e]">
          {currT.addNewHabit}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default HabitList;
