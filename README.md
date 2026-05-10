Card Game Score Tracker (Xiaoqi Card Game)
Mahjong & Card Game Room Scoring Mini Program
Developed based on uni-app, this is a dedicated WeChat Mini Program for mahjong and card game entertainment.
It supports private room creation, real-time scoring, tea fee accounting and WeChat ads monetization.
The front-end code is fully open-source.
The back-end code is still under improvement and available via paid purchase only.
⚠️ Open Source Disclaimer (Must Read)
This project is only for personal technical learning and private entertainment, open source for free sharing.
No after-sales service, deployment guidance, technical support or secondary development service will be provided.
The backend is developed with ThinkPHP5.1 + MySQL, not UniCloud. Please build your own backend environment.
Strictly prohibited for gambling and illegal chess/card related scenarios. Users shall bear all risks for commercial or unauthorized usage.
The source code is unencrypted and backdoor-free. Free to learn and modify, malicious resale or unauthorized dissemination is prohibited.
📱 Mini Program QR Code


📸 Feature Screenshots
表格
Create Room	Real-time Scoring	Expense / Tea Fee Accounting	History Record Query
✨ Core Features
Room Management: Create or join a room with 6-digit room number. Room owner can control game start and settlement. Support QR code & WeChat share invitation.
Real-time Scoring: Player scores synchronized in real time; positive and negative scores highlighted automatically with consistent data for all players.
Custom Accounting: Support score transfer between players. Exclusive Tea Fee / Service Fee public expense accounting function.
Match History: Complete match records, score details and win/loss statistics permanently saved for inquiry.
WeChat Ads Monetization: Native reserved advertising slots for WeChat Ads. Enable with one click for passive revenue.
Online Status: Real-time online/offline player status display to avoid unnecessary waiting.
Friendly UI: Ad-free interface, simple operation, easy for beginners to use.
🛠 Tech Stack
表格
Module	Technology
Frontend Framework	uni-app (Vue.js)
Target Platform	WeChat Mini Program
Backend Framework	ThinkPHP 5.1
Database	MySQL 5.7+
Network Request	luch-request
Time Processing	dayjs
QR Code Generate	uqrcodejs
📂 Project Structure
bash
运行
├── pages/                  # Page Directory
│   ├── index/             # Home Page (Create / Join Room)
│   ├── history/          # History Record & Score Detail Page
│   ├── profile/          # Personal Center Page
│   └── room/             # Game Room & Core Scoring Page
│       ├── room.vue      # Room Main Page
│       └── detail.vue    # Scoring Detail Page
├── components/           # Custom Components
├── static/               # Static Resources (Images & Icons)
├── utils/                # Utility Functions & API Encapsulation
│   ├── cloudapi.js       # API Tools
│   └── request.js        # Request Encapsulation
├── backend/               # ThinkPHP5.1 Server Source Code
│   ├── application/      # Core Application Directory
│   ├── config/           # Configuration Files
│   └── database/         # Database SQL Script
└── README.md             # Project Documentation
使用说明
直接复制上面全部内容，替换你 GitHub 仓库的 README.md 即可；
