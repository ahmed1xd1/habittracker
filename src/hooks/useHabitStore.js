import { useState, useEffect, useCallback, useRef } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { I18nManager } from 'react-native';
import * as Haptics from 'expo-haptics';
import { colorScheme } from 'nativewind';
import { getCurrentHijriMonthIndex, calculateWeeklyProgress } from '../utils/helpers';
import { translations, HIJRI_MONTHS_AR } from '../utils/translations';

const STORAGE_KEYS = {
  HISTORY: '@habittracker_history',
  CURRENT_MONTH_ID: '@habittracker_currentMonthId',
  IS_DARK_MODE: '@habittracker_isDarkMode',
  LANG: '@habittracker_lang',
  CALENDAR_MODE: '@routeen_calendar_mode',
};

const createDefaultHistory = (calendarMode = 'hijri', lang = 'ar') => {
  let defaultMonthName;
  if (calendarMode === 'gregorian') {
    const t = translations[lang] || translations['ar'];
    defaultMonthName = t.gregorianMonths[new Date().getMonth()];
  } else {
    defaultMonthName = HIJRI_MONTHS_AR[getCurrentHijriMonthIndex()] || HIJRI_MONTHS_AR[8];
  }
  return [
    {
      id: `month-${defaultMonthName}-${Date.now()}`,
      name: defaultMonthName,
      shields: 3,
      monthDays: 30,
      intentions: '',
      reflections: '',
      habits: [],
    },
  ];
};

export const useHabitStore = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [history, setHistory] = useState([]);
  const [currentMonthId, setCurrentMonthId] = useState('');
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [lang, setLang] = useState('ar');
  const [calendarMode, setCalendarModeState] = useState('hijri');
  const [draftNotes, setDraftNotes] = useState({});
  const [currentWeek, setCurrentWeek] = useState(1);
  const [activeTab, setActiveTab] = useState('habits');
  const [showCelebration, setShowCelebration] = useState(false);

  // Debounce timer ref
  const saveTimerRef = useRef(null);

  // --- Load from AsyncStorage on mount ---
  useEffect(() => {
    const loadData = async () => {
      try {
        const [savedHistory, savedMonthId, savedDarkMode, savedLang, savedCalMode] =
          await Promise.all([
            AsyncStorage.getItem(STORAGE_KEYS.HISTORY),
            AsyncStorage.getItem(STORAGE_KEYS.CURRENT_MONTH_ID),
            AsyncStorage.getItem(STORAGE_KEYS.IS_DARK_MODE),
            AsyncStorage.getItem(STORAGE_KEYS.LANG),
            AsyncStorage.getItem(STORAGE_KEYS.CALENDAR_MODE),
          ]);

        const loadedLang = savedLang || 'ar';
        const loadedCalMode = savedCalMode || 'hijri';
        setCalendarModeState(loadedCalMode);
        setLang(loadedLang);
        // Apply RTL on startup
        const shouldBeRTL = loadedLang === 'ar';
        if (I18nManager.isRTL !== shouldBeRTL) {
          I18nManager.forceRTL(shouldBeRTL);
        }
        const darkMode = savedDarkMode === 'true';
        setIsDarkMode(darkMode);
        colorScheme.set(darkMode ? 'dark' : 'light');

        if (savedHistory) {
          const parsedHistory = JSON.parse(savedHistory);
          setHistory(parsedHistory);
          setCurrentMonthId(
            savedMonthId || (parsedHistory[0] ? parsedHistory[0].id : '')
          );
        } else {
          const defaultHistory = createDefaultHistory(loadedCalMode, loadedLang);
          setHistory(defaultHistory);
          setCurrentMonthId(defaultHistory[0].id);
        }
      } catch (e) {
        console.error('Failed to load data from AsyncStorage:', e);
        const defaultHistory = createDefaultHistory('hijri', 'ar');
        setHistory(defaultHistory);
        setCurrentMonthId(defaultHistory[0].id);
      } finally {
        setIsLoading(false);
      }
    };
    loadData();
  }, []);

  // --- Debounced save to AsyncStorage ---
  const saveData = useCallback(
    (newHistory, newMonthId, newDarkMode, newLang) => {
      if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
      saveTimerRef.current = setTimeout(async () => {
        try {
          await Promise.all([
            AsyncStorage.setItem(
              STORAGE_KEYS.HISTORY,
              JSON.stringify(newHistory)
            ),
            AsyncStorage.setItem(STORAGE_KEYS.CURRENT_MONTH_ID, newMonthId),
            AsyncStorage.setItem(
              STORAGE_KEYS.IS_DARK_MODE,
              String(newDarkMode)
            ),
            AsyncStorage.setItem(STORAGE_KEYS.LANG, newLang),
          ]);
        } catch (e) {
          console.error('Failed to save data to AsyncStorage:', e);
        }
      }, 200);
    },
    []
  );

  // Save whenever important state changes
  useEffect(() => {
    if (!isLoading && history.length > 0) {
      saveData(history, currentMonthId, isDarkMode, lang);
    }
  }, [history, currentMonthId, isDarkMode, lang, isLoading, saveData]);

  // --- Derived state ---
  const currT = translations[lang];
  const currentMonthData = history.find((m) => m.id === currentMonthId);
  const habits = currentMonthData ? currentMonthData.habits : [];
  const monthName = currentMonthData
    ? currentMonthData.name
    : currT.hijriMonths[getCurrentHijriMonthIndex()] || currT.hijriMonths[8];
  const availableShields = currentMonthData ? currentMonthData.shields : 3;
  const monthDays = currentMonthData ? (currentMonthData.monthDays || 30) : 30;
  // Support both old string format and new array format
  const rawIntentions = currentMonthData ? currentMonthData.intentions : [];
  const monthIntentions = Array.isArray(rawIntentions)
    ? rawIntentions
    : rawIntentions
    ? [{ id: 1, text: rawIntentions, date: '' }]
    : [];
  const monthReflections = currentMonthData
    ? currentMonthData.reflections || ''
    : '';
  const weeklyProgress = calculateWeeklyProgress(habits, currentWeek);

  // --- Actions ---
  const updateCurrentMonthData = useCallback(
    (updates) => {
      setHistory((prev) =>
        prev.map((month) =>
          month.id === currentMonthId ? { ...month, ...updates } : month
        )
      );
    },
    [currentMonthId]
  );

  const handleSelectMonth = useCallback(
    (selectedMonthName) => {
      const existingMonth = history.find((m) => m.name === selectedMonthName);
      if (existingMonth) {
        setCurrentMonthId(existingMonth.id);
      } else {
        const newMonthId = `month-${Date.now()}`;
        const newHabits = habits.map((h) => ({
          ...h,
          progress: Array(35).fill(0),
          showSettings: false,
        }));
        const newMonth = {
          id: newMonthId,
          name: selectedMonthName,
          shields: 3,
          monthDays: 30,
          intentions: '',
          reflections: '',
          habits: newHabits,
        };
        setHistory((prev) => [newMonth, ...prev]);
        setCurrentMonthId(newMonthId);
      }
      setCurrentWeek(1);
    },
    [history, habits]
  );

  const startNewMonth = useCallback(() => {
    if (calendarMode === 'gregorian') {
      const months = (currT.gregorianMonths) || [];
      if (months.length === 0) return;
      const currentIdx = months.indexOf(monthName);
      const nextIdx = currentIdx !== -1 ? (currentIdx + 1) % 12 : new Date().getMonth();
      handleSelectMonth(months[nextIdx]);
    } else {
      const currentIndex = getCurrentHijriMonthIndex();
      const nextIndex = (currentIndex + 1) % 12;
      handleSelectMonth(HIJRI_MONTHS_AR[nextIndex]);
    }
  }, [calendarMode, currT, monthName, handleSelectMonth]);

  const toggleProgress = useCallback(
    (habitId, dayIndex) => {
      const absoluteIndex = (currentWeek - 1) * 7 + dayIndex;
      setHistory((prev) => {
        const newHistory = prev.map((month) => {
          if (month.id !== currentMonthId) return month;
          const updatedHabits = month.habits.map((h) => {
            if (h.id !== habitId) return h;
            // Ensure progress array is always at least 35 long
            const newProgress = [...h.progress];
            while (newProgress.length < 35) newProgress.push(0);
            if (newProgress[absoluteIndex] === 'shield')
              newProgress[absoluteIndex] = 0;
            else if ((newProgress[absoluteIndex] ?? 0) < h.target)
              newProgress[absoluteIndex] = (newProgress[absoluteIndex] ?? 0) + 1;
            else newProgress[absoluteIndex] = 0;
            return { ...h, progress: newProgress };
          });
          return { ...month, habits: updatedHabits };
        });

        // Check daily completion
        const updatedMonth = newHistory.find((m) => m.id === currentMonthId);
        if (updatedMonth) {
          const changedHabit = updatedMonth.habits.find((h) => h.id === habitId);
          if (changedHabit && changedHabit.progress[absoluteIndex] === changedHabit.target) {
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
            const isAllCompleted = updatedMonth.habits.every(
              (h) =>
                h.name.trim() === '' ||
                h.progress[absoluteIndex] >= h.target ||
                h.progress[absoluteIndex] === 'shield'
            );
            if (isAllCompleted && updatedMonth.habits.length > 0) {
              setShowCelebration(true);
              setTimeout(() => setShowCelebration(false), 2000);
            }
          } else {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
          }
        }

        return newHistory;
      });
    },
    [currentWeek, currentMonthId]
  );

  const handleUseShield = useCallback(
    (habitId) => {
      if (availableShields <= 0) return;
      const habit = habits.find((h) => h.id === habitId);
      if (!habit) return;

      let targetIndex = -1;
      const weekStart = (currentWeek - 1) * 7;
      const weekEnd = weekStart + 7;

      for (let i = weekStart; i < weekEnd; i++) {
        if (habit.progress[i] < habit.target && habit.progress[i] !== 'shield') {
          targetIndex = i;
          break;
        }
      }

      if (targetIndex !== -1) {
        const updatedHabits = habits.map((h) => {
          if (h.id === habitId) {
            const newProgress = [...h.progress];
            newProgress[targetIndex] = 'shield';
            return { ...h, progress: newProgress };
          }
          return h;
        });
        updateCurrentMonthData({
          habits: updatedHabits,
          shields: availableShields - 1,
        });

        // Check daily completion after shield
        const dayIndex = targetIndex - weekStart;
        const absoluteIndex = targetIndex;
        const isAllCompleted = updatedHabits.every(
          (h) =>
            h.name.trim() === '' ||
            h.progress[absoluteIndex] >= h.target ||
            h.progress[absoluteIndex] === 'shield'
        );
        if (isAllCompleted && updatedHabits.length > 0) {
          setShowCelebration(true);
          setTimeout(() => setShowCelebration(false), 2000);
        }
      }
    },
    [availableShields, habits, currentWeek, updateCurrentMonthData]
  );

  const updateHabitName = useCallback(
    (id, newName) => {
      updateCurrentMonthData({
        habits: habits.map((h) => (h.id === id ? { ...h, name: newName } : h)),
      });
    },
    [habits, updateCurrentMonthData]
  );

  const handleDraftChange = useCallback((habitId, text) => {
    setDraftNotes((prev) => ({ ...prev, [habitId]: text }));
  }, []);

  const addHabitNote = useCallback(
    (habitId) => {
      const text = draftNotes[habitId];
      if (!text || text.trim() === '') return;
      const newNote = {
        id: Date.now(),
        text: text.trim(),
        date: new Date().toLocaleDateString(
          lang === 'ar' ? 'ar-EG' : 'en-US',
          { month: 'short', day: 'numeric' }
        ),
      };
      updateCurrentMonthData({
        habits: habits.map((h) =>
          h.id === habitId
            ? { ...h, notes: [newNote, ...(h.notes || [])] }
            : h
        ),
      });
      setDraftNotes((prev) => ({ ...prev, [habitId]: '' }));
    },
    [draftNotes, lang, habits, updateCurrentMonthData]
  );

  const deleteHabitNote = useCallback(
    (habitId, noteId) => {
      updateCurrentMonthData({
        habits: habits.map((h) =>
          h.id === habitId
            ? { ...h, notes: h.notes.filter((n) => n.id !== noteId) }
            : h
        ),
      });
    },
    [habits, updateCurrentMonthData]
  );

  const toggleHabitSettings = useCallback(
    (id) => {
      updateCurrentMonthData({
        habits: habits.map((h) =>
          h.id === id ? { ...h, showSettings: !h.showSettings } : h
        ),
      });
    },
    [habits, updateCurrentMonthData]
  );

  const changeTarget = useCallback(
    (id, increment) => {
      updateCurrentMonthData({
        habits: habits.map((h) =>
          h.id === id
            ? { ...h, target: Math.max(1, Math.min(10, h.target + increment)) }
            : h
        ),
      });
    },
    [habits, updateCurrentMonthData]
  );

  const addEmptyHabitRow = useCallback(() => {
    updateCurrentMonthData({
      habits: [
        ...habits,
        {
          id: Date.now(),
          name: '',
          notes: [],
          showSettings: false,
          target: 1,
          progress: Array(35).fill(0),
        },
      ],
    });
  }, [habits, updateCurrentMonthData]);

  const deleteHabit = useCallback(
    (id) => {
      updateCurrentMonthData({
        habits: habits.filter((h) => h.id !== id),
      });
    },
    [habits, updateCurrentMonthData]
  );

  const addIntention = useCallback(
    (text) => {
      if (!text || !text.trim()) return;
      const newIntention = {
        id: Date.now(),
        text: text.trim(),
        date: new Date().toLocaleDateString(
          lang === 'ar' ? 'ar-EG' : 'en-US',
          { month: 'short', day: 'numeric' }
        ),
      };
      const current = Array.isArray(rawIntentions) ? rawIntentions : monthIntentions;
      updateCurrentMonthData({ intentions: [newIntention, ...current] });
    },
    [rawIntentions, monthIntentions, lang, updateCurrentMonthData]
  );

  const deleteIntention = useCallback(
    (id) => {
      updateCurrentMonthData({
        intentions: monthIntentions.filter((i) => i.id !== id),
      });
    },
    [monthIntentions, updateCurrentMonthData]
  );

  const updateReflections = useCallback(
    (text) => {
      updateCurrentMonthData({ reflections: text });
    },
    [updateCurrentMonthData]
  );

  const reorderHabit = useCallback((id, direction) => {
    const idx = habits.findIndex((h) => h.id === id);
    if (direction === 'up' && idx > 0) {
      const newHabits = [...habits];
      [newHabits[idx - 1], newHabits[idx]] = [newHabits[idx], newHabits[idx - 1]];
      updateCurrentMonthData({ habits: newHabits });
    } else if (direction === 'down' && idx < habits.length - 1) {
      const newHabits = [...habits];
      [newHabits[idx], newHabits[idx + 1]] = [newHabits[idx + 1], newHabits[idx]];
      updateCurrentMonthData({ habits: newHabits });
    }
  }, [habits, updateCurrentMonthData]);

  const setMonthDays = useCallback((days) => {
    updateCurrentMonthData({ monthDays: days });
  }, [updateCurrentMonthData]);

  const toggleDarkMode = useCallback((value) => {
    setIsDarkMode(value);
    colorScheme.set(value ? 'dark' : 'light');
  }, []);

  const toggleLang = useCallback((newLang) => {
    setLang(newLang);
    // Note: RTL layout applies on next app restart
  }, []);

  const setCalendarMode = useCallback(async (mode) => {
    setCalendarModeState(mode);
    await AsyncStorage.setItem(STORAGE_KEYS.CALENDAR_MODE, mode);
  }, []);

  // Available months based on calendar mode
  const availableMonths = calendarMode === 'gregorian'
    ? (currT.gregorianMonths || [])
    : (HIJRI_MONTHS_AR || []);

  return {
    isLoading,
    history,
    currentMonthId,
    isDarkMode,
    lang,
    calendarMode,
    availableMonths,
    draftNotes,
    currentWeek,
    activeTab,
    showCelebration,
    currT,
    currentMonthData,
    habits,
    monthName,
    monthDays,
    availableShields,
    monthIntentions,
    monthReflections,
    weeklyProgress,
    setIsDarkMode: toggleDarkMode,
    setLang: toggleLang,
    setCalendarMode,
    setCurrentWeek,
    setActiveTab,
    setShowCelebration,
    setMonthDays,
    handleSelectMonth,
    startNewMonth,
    toggleProgress,
    handleUseShield,
    updateHabitName,
    handleDraftChange,
    addHabitNote,
    deleteHabitNote,
    toggleHabitSettings,
    changeTarget,
    addEmptyHabitRow,
    deleteHabit,
    reorderHabit,
    addIntention,
    deleteIntention,
    updateReflections,
  };
};
