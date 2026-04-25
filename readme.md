# Routeen (روتين) - Habit Tracker

A premium, minimalist daily habit tracker with high information density. Built with React Native (Expo) and NativeWind.

## 🌟 Features

- **4-Week Visual Tracking Grid**: Get a bird's-eye view of your month.
- **Bilingual Support**: Full Arabic (RTL) and English (LTR) support with dynamic toggling.
- **Dark/Light Mode**: Sleek themes that adapt to your preference, complete with smooth glassmorphism effects.
- **"Shields" Gamification**: Protect your streaks on days you can't complete your habits.
- **Mini-Journal/Notes**: Add reflections and notes for individual habits directly in the tracker.
- **Dual Calendar Support**: Smart Hijri and Gregorian date displays.
- **Offline Persistence**: Everything runs locally using `AsyncStorage`. Your habits, history, and settings survive app restarts without needing an internet connection or account.
- **Haptic Feedback**: Enjoy satisfying micro-interactions using `expo-haptics`.

## 🚀 Tech Stack

- **Framework**: React Native (Expo Managed Workflow)
- **Styling**: NativeWind (Tailwind CSS for React Native)
- **Icons**: Lucide React Native
- **Storage**: `@react-native-async-storage/async-storage`
- **Animations**: `react-native-reanimated`
- **Bottom Sheets**: `@gorhom/bottom-sheet`

## 🛠 Setup & Installation

To run this project locally:

1. Clone the repository:
```bash
git clone https://github.com/ahmed1xd1/habittracker.git
cd habittracker
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npx expo start
```

## 📱 Building the App

To generate an Android APK locally:
```bash
npx expo prebuild --clean
cd android
./gradlew assembleRelease
```
The generated APK will be located in `android/app/build/outputs/apk/release/app-release.apk`.