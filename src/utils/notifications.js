import * as Notifications from 'expo-notifications';
import AsyncStorage from '@react-native-async-storage/async-storage';

const REMINDERS_KEY = '@routeen_reminders';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export async function requestNotifPermission() {
  const { status } = await Notifications.requestPermissionsAsync();
  return status === 'granted';
}

// Load all saved reminders
export async function getReminders() {
  const saved = await AsyncStorage.getItem(REMINDERS_KEY);
  return saved ? JSON.parse(saved) : [];
}

// Schedule a single reminder
async function scheduleOne({ id, hour, minute = 0 }) {
  try {
    await Notifications.scheduleNotificationAsync({
      identifier: id,
      content: {
        title: 'روتين 🌙',
        body: 'حان وقت تسجيل عاداتك اليومية ✨',
        sound: true,
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.DAILY,
        hour,
        minute,
      },
    });
  } catch (_) {}
}

// Add a new reminder
export async function addReminder(hour, minute = 0) {
  const reminders = await getReminders();
  const newOne = { id: `notif_${Date.now()}`, hour, minute };
  const updated = [...reminders, newOne];
  await AsyncStorage.setItem(REMINDERS_KEY, JSON.stringify(updated));
  await scheduleOne(newOne);
  return updated;
}

// Remove a reminder
export async function removeReminder(id) {
  const reminders = await getReminders();
  try { await Notifications.cancelScheduledNotificationAsync(id); } catch (_) {}
  const updated = reminders.filter((r) => r.id !== id);
  await AsyncStorage.setItem(REMINDERS_KEY, JSON.stringify(updated));
  return updated;
}

// Reschedule all (on app start)
export async function rescheduleAll() {
  const reminders = await getReminders();
  for (const r of reminders) await scheduleOne(r);
}

export function formatHour(hour, minute = 0) {
  const suffix = hour >= 12 ? 'م' : 'ص';
  const h = hour > 12 ? hour - 12 : hour === 0 ? 12 : hour;
  const m = minute === 0 ? '00' : String(minute).padStart(2, '0');
  return `${h}:${m} ${suffix}`;
}
