Based on the code map you provided, I can see this is a uni-app project called "dapaijizhang" (Card Game Score Tracker). Let me create a comprehensive README for this project.

---

# Card Game Score Tracker

A cross-platform mini-program application developed with uni-app for recording and managing score points in card games.

## Features

- **Score Recording**: Quickly record scores for each game session
- **History Query**: View past game records and statistical data
- **Room Management**: Create and manage game rooms
- **Profile Management**: Manage personal user information
- **Data Analysis**: Analyze game performance trends

## Technology Stack

- **Frontend Framework**: uni-app (Vue.js)
- **UI Component Library**: uView UI 2.0
- **State Management**: Vuex
- **Cloud Development**: uniCloud

## Project Structure

```
├── pages/                  # Page directories
│   ├── index/             # Home page
│   ├── history/          # History page
│   ├── profile/          # Profile page
│   └── room/             # Room-related pages
├── components/           # Custom components
├── store/                # Vuex state management
├── static/               # Static resources
├── utils/                # Utility functions
└── uni_modules/         # uni-app modules
    └── uview-ui/         # uView UI component library
```

## Page Descriptions

| Page | Path | Description |
|------|------|-------------|
| Home | `pages/index/index.vue` | Main interface for recording game scores |
| History | `pages/history/history.vue` | Query past game results |
| Profile | `pages/profile/profile.vue` | User profile center |
| Edit Profile | `pages/profile/edit.vue` | Edit personal information |
| Rooms | `pages/room/room.vue` | List of game rooms |
| Room Detail | `pages/room/detail.vue` | Details of a specific room |

## Running Instructions

### Environment Requirements

- Node.js 14.x+
- HBuilderX (recommended) or uni-app CLI

### Install Dependencies

```bash
npm install
```

### Run Project

#### Run via HBuilderX
1. Open the project in HBuilderX
2. Select Run → Run on Mini Program Simulator or Run on Browser

#### Run via CLI
```bash
# Run on H5
npm run dev:%PLATFORM%

# Run on WeChat Mini Program
npm run dev:mp-weixin

# Run on Alipay Mini Program
npm run dev:mp-alipay
```

### Build Project

```bash
# Build for H5
npm run build:%PLATFORM%

# Build for WeChat Mini Program
npm run build:mp-weixin

# Build for Alipay Mini Program
npm run build:mp-alipay
```

## Usage Guide

1. **Create a Room**: Create a new game room on the Rooms page
2. **Record Scores**: After each game, record each player’s score
3. **View History**: Check past game records on the History page
4. **Manage Profile**: Edit your personal information in the Profile center

## Dependency Overview

- **uView UI**: A UI component library for the uni-app ecosystem, offering rich UI components
- **luch-request**: An HTTP request library for communication with backend APIs
- **dayjs**: A lightweight library for date and time manipulation

## License

MIT License

---

Ideal for users who need to track scores in card games, especially suitable for friends who frequently play offline card games.