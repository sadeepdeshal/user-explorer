# 📱 User Explorer App

> A modern React Native mobile application for browsing and exploring user profiles with real-time search capabilities.

[![React Native](https://img.shields.io/badge/React%20Native-0.81.5-blue.svg)](https://reactnative.dev/)
[![Expo](https://img.shields.io/badge/Expo-SDK%2054-000020.svg)](https://expo.dev/)

## 🎯 Overview

User Explorer is a mobile application built with React Native and Expo that demonstrates modern mobile development practices. The app fetches user data from a public REST API and provides an intuitive interface for browsing and viewing detailed user information.

**Built as part of a Post-Interview Assessment demonstrating:**
- REST API integration
- Dynamic data rendering
- Navigation patterns
- Search/filter functionality
- Error handling and loading states

## ✨ Features

### Core Features
- 📊 **User List View** - Browse a comprehensive list of users
- 🔍 **Real-time Search** - Filter users by name instantly
- 👤 **Detailed Profiles** - View complete user information
- 🔄 **Pull to Refresh** - Refresh user data with a simple gesture
- ⚡ **Optimized Performance** - FlatList implementation for smooth scrolling

### Technical Features
- ✅ Loading states with activity indicators
- ✅ Error handling with user-friendly alerts
- ✅ Clean and responsive UI design
- ✅ Stack-based navigation system
- ✅ Functional components with React Hooks

## 🛠️ Tech Stack

| Technology | Purpose |
|-----------|---------|
| **React Native** | Mobile app framework |
| **Expo** | Development platform and build tool |
| **React Navigation** | Navigation library (Stack Navigator) |
| **Axios** | HTTP client for API requests |
| **JSONPlaceholder** | Fake REST API for testing |

### Dependencies

```json
{
  "react": "19.1.0",
  "react-native": "0.81.5",
  "expo": "~54.0.0",
  "@react-navigation/native": "^7.0.0",
  "@react-navigation/stack": "^7.0.0",
  "axios": "^1.7.2"
}
```

## 📦 Prerequisites

Before running this project, ensure you have the following installed:

- **Node.js** (v16 or higher) - [Download](https://nodejs.org/)
- **npm** or **yarn** - Package manager
- **Expo Go App** - Install from [App Store](https://apps.apple.com/app/expo-go/id982107779) or [Google Play](https://play.google.com/store/apps/details?id=host.exp.exponent)

## 🚀 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/sadeepdeshal/user-explorer.git
   cd user-explorer
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Clear cache (if needed)**
   ```bash
   npm start -- --clear
   ```

## 📱 Running the App

### Development Mode

1. **Start the development server**
   ```bash
   npm start
   # or
   npx expo start
   ```

2. **Run on your device**
   - Scan the QR code with **Expo Go** (Android) or **Camera app** (iOS)
   - The app will load automatically

### Platform-Specific Commands

```bash
# Run on Android emulator
npm run android

# Run on iOS simulator (macOS only)
npm run ios

# Run on web browser
npm run web
```

## Project Structure

```
user-explorer/
├── App.js                      # Main app component with navigation setup
├── screens/
│   ├── UserListScreen.js       # User list with search functionality
│   └── UserDetailsScreen.js    # Detailed user profile view
├── package.json                # Project dependencies and scripts
├── README.md                   # Project documentation
└── node_modules/               # Installed dependencies
```

### Key Files

- **`App.js`** - Navigation container and stack navigator configuration
- **`UserListScreen.js`** - Fetches and displays users with search and refresh
- **`UserDetailsScreen.js`** - Shows detailed information for selected user

## 🌐 API Reference

The app uses the **JSONPlaceholder** API for demo data.

### Endpoint
```
GET https://jsonplaceholder.typicode.com/users
```

### Response Example
```json
[
  {
    "id": 1,
    "name": "Leanne Graham",
    "email": "Sincere@april.biz",
    "phone": "1-770-736-8031 x56442",
    "website": "hildegard.org",
    "company": {
      "name": "Romaguera-Crona"
    },
    "address": {
      "street": "Kulas Light",
      "city": "Gwenborough"
    }
  }
]
```

**⭐ If you find this project useful, please consider giving it a star!**

