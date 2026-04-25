/**
 * Calculate the longest streak of completed days.
 */
export const calculateStreak = (progress, target) => {
  let maxStreak = 0;
  let currentStreak = 0;
  progress.forEach((val) => {
    if (val >= target || val === 'shield') {
      currentStreak++;
      if (currentStreak > maxStreak) maxStreak = currentStreak;
    } else {
      currentStreak = 0;
    }
  });
  return maxStreak;
};

/**
 * Calculate weekly completion percentage.
 */
export const calculateWeeklyProgress = (habits, currentWeek) => {
  if (habits.length === 0) return 0;
  let totalPossible = habits.length * 7;
  let totalCompleted = 0;
  habits.forEach((habit) => {
    for (let i = (currentWeek - 1) * 7; i < currentWeek * 7; i++) {
      if (habit.progress[i] >= habit.target || habit.progress[i] === 'shield')
        totalCompleted++;
    }
  });
  return Math.round((totalCompleted / totalPossible) * 100);
};

/**
 * Get the current Hijri month index (0-based).
 */
export const getCurrentHijriMonthIndex = () => {
  try {
    return (
      parseInt(
        new Intl.DateTimeFormat('en-US-u-ca-islamic', {
          month: 'numeric',
        }).format(new Date())
      ) - 1
    );
  } catch (e) {
    return 8;
  }
};

/**
 * Get the Hijri date string.
 */
export const getHijriDate = (lang) => {
  try {
    return new Intl.DateTimeFormat(
      lang === 'ar' ? 'ar-SA-u-ca-islamic' : 'en-US-u-ca-islamic',
      {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      }
    ).format(new Date());
  } catch (e) {
    return lang === 'ar' ? 'التاريخ الهجري' : 'Hijri Date';
  }
};

/**
 * Get the Gregorian date string.
 */
export const getGregorianDate = (lang) => {
  return new Intl.DateTimeFormat(lang === 'ar' ? 'ar-EG' : 'en-US', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  }).format(new Date());
};
