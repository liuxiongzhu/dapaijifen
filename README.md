

Based on the code map you provided, I can see this is a uni-app project called "dapaijizhang" (打牌记帐 - Card Game Score Tracker). Let me create a comprehensive README for this project.

---

# 打牌记帐 (Card Game Score Tracker)

一个基于 uni-app 开发的跨平台小程序应用，用于记录和管理扑克牌游戏的积分分数。

## 功能特点

- **积分记录**：快速记录每局游戏的分数
- **历史查询**：查看历史游戏记录和统计数据
- **房间管理**：创建和管理游戏房间
- **个人中心**：用户个人资料管理
- **数据分析**：查看游戏成绩趋势

## 技术栈

- **前端框架**：uni-app (Vue.js)
- **UI 组件库**：uView UI 2.0
- **状态管理**：Vuex
- **云开发**：uniCloud

## 项目结构

```
├── pages/                  # 页面目录
│   ├── index/             # 首页
│   ├── history/          # 历史记录页
│   ├── profile/          # 个人中心页
│   └── room/             # 房间相关页面
├── components/           # 自定义组件
├── store/                # Vuex 状态管理
├── static/               # 静态资源
├── utils/                # 工具函数
└── uni_modules/         # uni-app 模块
    └── uview-ui/         # uView UI 组件库
```

## 页面说明

| 页面 | 路径 | 说明 |
|------|------|------|
| 首页 | `pages/index/index.vue` | 游戏积分记录主界面 |
| 历史 | `pages/history/history.vue` | 历史战绩查询 |
| 个人 | `pages/profile/profile.vue` | 个人中心 |
| 编辑资料 | `pages/profile/edit.vue` | 编辑个人信息 |
| 房间 | `pages/room/room.vue` | 游戏房间列表 |
| 房间详情 | `pages/room/detail.vue` | 房间详情 |

## 运行说明

### 环境要求

- Node.js 14.x+
- HBuilderX (推荐) 或 uni-app CLI

### 安装依赖

```bash
npm install
```

### 运行项目

#### HBuilderX 运行
1. 使用 HBuilderX 打开项目
2. 选择 运行 → 运行到小程序模拟器 或 运行到浏览器

#### CLI 运行
```bash
# 运行到 H5
npm run dev:%PLATFORM%

# 运行到微信小程序
npm run dev:mp-weixin

# 运行到支付宝小程序
npm run dev:mp-alipay
```

### 发行项目

```bash
# 发行到 H5
npm run build:%PLATFORM%

# 发行到微信小程序
npm run build:mp-weixin

# 发行到支付宝小程序
npm run build:mp-alipay
```

## 使用指南

1. **创建房间**：在房间页面创建新的游戏房间
2. **记录分数**：每局结束后记录各位玩家的得分
3. **查看历史**：可在历史页面查看过往游戏记录
4. **个人管理**：在个人中心编辑个人资料

## 依赖包说明

- **uView UI**：uni-app 生态的 UI 组件库，提供丰富的组件支持
- **luch-request**：HTTP 请求库，用于与后端 API 通信
- **dayjs**：时间处理库

## 许可证

MIT License

---

适用于需要记录扑克牌游戏积分的用户群体，特别适合经常进行线下扑克游戏的朋友使用。