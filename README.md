# 打牌记账后端API接口文档v1.0

## 文档说明

- **基础URL**: `http://localhost:8080`
- **数据格式**: JSON
- **字符编码**: UTF-8
- **版本**: v1.0

## 统一响应格式

所有接口均返回以下格式的JSON数据：

```json
{
    "code": 200,           // 状态码，200表示成功，其他表示失败
    "message": "操作成功",  // 响应消息
    "data": {}             // 响应数据，可为对象、数组或null
}
```

### 状态码说明

| 状态码 | 说明           |
| ------ | -------------- |
| 200    | 操作成功       |
| 400    | 请求参数错误   |
| 500    | 服务器内部错误 |

---

## 目录

1. [用户接口 (UserController)](#1-用户接口)
2. [房间接口 (RoomController)](#2-房间接口)
3. [房间用户关联接口 (RoomUserController)](#3-房间用户关联接口)
4. [游戏回合接口 (GameRoundController)](#4-游戏回合接口)
5. [游戏结果接口 (GameResultController)](#5-游戏结果接口)
6. [房间交易接口 (RoomTransactionController)](#6-房间交易接口)

---

## 1. 用户接口

### 1.1 创建用户

**接口地址**: `/user/create`

**请求方式**: `POST`

**Content-Type**: `application/json`

**请求参数**:

| 参数名   | 类型    | 必填 | 说明                     |
| -------- | ------- | ---- | ------------------------ |
| username | String  | 是   | 用户名，唯一             |
| avatar   | String  | 否   | 头像URL                  |
| gender   | Integer | 否   | 性别：0-未知，1-男，2-女 |

**请求示例**:

```json
{
    "username": "zhangsan",
    "avatar": "http://example.com/avatar.jpg",
    "gender": 1
}
```

**响应示例**:

```json
{
    "code": 200,
    "message": "创建用户成功",
    "data": {
        "userId": 1,
        "username": "zhangsan",
        "avatar": "http://example.com/avatar.jpg",
        "gender": 1,
        "createdAt": "2026-01-28 15:30:00",
        "updatedAt": "2026-01-28 15:30:00"
    }
}
```

---

### 1.2 删除用户

**接口地址**: `/user/delete`

**请求方式**: `POST`

**请求参数**:

| 参数名 | 类型    | 必填 | 说明   |
| ------ | ------- | ---- | ------ |
| userId | Integer | 是   | 用户ID |

**请求示例**:

```
POST /user/delete?userId=1
```

**响应示例**:

```json
{
    "code": 200,
    "message": "删除用户成功",
    "data": true
}
```

---

### 1.3 更新用户

**接口地址**: `/user/update`

**请求方式**: `POST`

**Content-Type**: `application/json`

**请求参数**:

| 参数名   | 类型    | 必填 | 说明    |
| -------- | ------- | ---- | ------- |
| userId   | Integer | 是   | 用户ID  |
| username | String  | 是   | 用户名  |
| avatar   | String  | 否   | 头像URL |
| gender   | Integer | 否   | 性别    |

**请求示例**:

```json
{
    "userId": 1,
    "username": "zhangsan_new",
    "avatar": "http://example.com/new_avatar.jpg",
    "gender": 2
}
```

**响应示例**:

```json
{
    "code": 200,
    "message": "更新用户成功",
    "data": {
        "userId": 1,
        "username": "zhangsan_new",
        "avatar": "http://example.com/new_avatar.jpg",
        "gender": 2,
        "createdAt": "2026-01-28 15:30:00",
        "updatedAt": "2026-01-28 16:00:00"
    }
}
```

---

### 1.4 根据ID查询用户

**接口地址**: `/user/getById`

**请求方式**: `GET`

**请求参数**:

| 参数名 | 类型    | 必填 | 说明   |
| ------ | ------- | ---- | ------ |
| userId | Integer | 是   | 用户ID |

**请求示例**:

```
GET /user/getById?userId=1
```

**响应示例**:

```json
{
    "code": 200,
    "message": "操作成功",
    "data": {
        "userId": 1,
        "username": "zhangsan",
        "avatar": "http://example.com/avatar.jpg",
        "gender": 1,
        "createdAt": "2026-01-28 15:30:00",
        "updatedAt": "2026-01-28 15:30:00"
    }
}
```

---

### 1.5 根据用户名查询用户

**接口地址**: `/user/getByUsername`

**请求方式**: `GET`

**请求参数**:

| 参数名   | 类型   | 必填 | 说明   |
| -------- | ------ | ---- | ------ |
| username | String | 是   | 用户名 |

**请求示例**:

```
GET /user/getByUsername?username=zhangsan
```

**响应示例**:

```json
{
    "code": 200,
    "message": "操作成功",
    "data": {
        "userId": 1,
        "username": "zhangsan",
        "avatar": "http://example.com/avatar.jpg",
        "gender": 1,
        "createdAt": "2026-01-28 15:30:00",
        "updatedAt": "2026-01-28 15:30:00"
    }
}
```

---

### 1.6 查询所有用户

**接口地址**: `/user/getAll`

**请求方式**: `GET`

**请求参数**: 无

**请求示例**:

```
GET /user/getAll
```

**响应示例**:

```json
{
    "code": 200,
    "message": "操作成功",
    "data": [
        {
            "userId": 1,
            "username": "zhangsan",
            "avatar": "http://example.com/avatar.jpg",
            "gender": 1,
            "createdAt": "2026-01-28 15:30:00",
            "updatedAt": "2026-01-28 15:30:00"
        },
        {
            "userId": 2,
            "username": "lisi",
            "avatar": "http://example.com/avatar2.jpg",
            "gender": 2,
            "createdAt": "2026-01-28 16:00:00",
            "updatedAt": "2026-01-28 16:00:00"
        }
    ]
}
```

---

### 1.7 根据性别查询用户

**接口地址**: `/user/getByGender`

**请求方式**: `GET`

**请求参数**:

| 参数名 | 类型    | 必填 | 说明                     |
| ------ | ------- | ---- | ------------------------ |
| gender | Integer | 是   | 性别：0-未知，1-男，2-女 |

**请求示例**:

```
GET /user/getByGender?gender=1
```

**响应示例**:

```json
{
    "code": 200,
    "message": "操作成功",
    "data": [
        {
            "userId": 1,
            "username": "zhangsan",
            "avatar": "http://example.com/avatar.jpg",
            "gender": 1,
            "createdAt": "2026-01-28 15:30:00",
            "updatedAt": "2026-01-28 15:30:00"
        }
    ]
}
```

---

### 1.8 检查用户名是否存在

**接口地址**: `/user/usernameExists`

**请求方式**: `GET`

**请求参数**:

| 参数名   | 类型   | 必填 | 说明   |
| -------- | ------ | ---- | ------ |
| username | String | 是   | 用户名 |

**请求示例**:

```
GET /user/usernameExists?username=zhangsan
```

**响应示例**:

```json
{
    "code": 200,
    "message": "操作成功",
    "data": true
}
```

---

### 1.9 统计用户总数

**接口地址**: `/user/count`

**请求方式**: `GET`

**请求参数**: 无

**请求示例**:

```
GET /user/count
```

**响应示例**:

```json
{
    "code": 200,
    "message": "操作成功",
    "data": 10
}
```

---

## 2. 房间接口

### 2.1 创建房间

**接口地址**: `/room/create`

**请求方式**: `POST`

**Content-Type**: `application/json`

**请求参数**:

| 参数名     | 类型    | 必填 | 说明                                    |
| ---------- | ------- | ---- | --------------------------------------- |
| roomCode   | String  | 是   | 房间代码，唯一                          |
| roomName   | String  | 是   | 房间名称                                |
| ownerId    | Integer | 是   | 房主用户ID                              |
| maxPlayers | Integer | 否   | 最大玩家数，默认10                      |
| status     | Integer | 否   | 状态：0-等待，1-进行中，2-已结束，默认0 |

**请求示例**:

```json
{
    "roomCode": "ROOM001",
    "roomName": "测试房间",
    "ownerId": 1,
    "maxPlayers": 10,
    "status": 0
}
```

**响应示例**:

```json
{
    "code": 200,
    "message": "创建房间成功",
    "data": {
        "roomId": 1,
        "roomCode": "ROOM001",
        "roomName": "测试房间",
        "ownerId": 1,
        "maxPlayers": 10,
        "status": 0,
        "createdAt": "2026-01-28 15:30:00",
        "closedAt": null
    }
}
```

---

### 2.2 删除房间

**接口地址**: `/room/delete`

**请求方式**: `POST`

**请求参数**:

| 参数名 | 类型    | 必填 | 说明   |
| ------ | ------- | ---- | ------ |
| roomId | Integer | 是   | 房间ID |

**请求示例**:

```
POST /room/delete?roomId=1
```

**响应示例**:

```json
{
    "code": 200,
    "message": "删除房间成功",
    "data": true
}
```

---

### 2.3 更新房间

**接口地址**: `/room/update`

**请求方式**: `POST`

**Content-Type**: `application/json`

**请求参数**:

| 参数名     | 类型    | 必填 | 说明       |
| ---------- | ------- | ---- | ---------- |
| roomId     | Integer | 是   | 房间ID     |
| roomName   | String  | 否   | 房间名称   |
| maxPlayers | Integer | 否   | 最大玩家数 |
| status     | Integer | 否   | 状态       |
| closedAt   | String  | 否   | 关闭时间   |

**请求示例**:

```json
{
    "roomId": 1,
    "roomName": "新房间名称",
    "maxPlayers": 8,
    "status": 1
}
```

**响应示例**:

```json
{
    "code": 200,
    "message": "更新房间成功",
    "data": {
        "roomId": 1,
        "roomCode": "ROOM001",
        "roomName": "新房间名称",
        "ownerId": 1,
        "maxPlayers": 8,
        "status": 1,
        "createdAt": "2026-01-28 15:30:00",
        "closedAt": null
    }
}
```

---

### 2.4 根据ID查询房间

**接口地址**: `/room/getById`

**请求方式**: `GET`

**请求参数**:

| 参数名 | 类型    | 必填 | 说明   |
| ------ | ------- | ---- | ------ |
| roomId | Integer | 是   | 房间ID |

**请求示例**:

```
GET /room/getById?roomId=1
```

**响应示例**:

```json
{
    "code": 200,
    "message": "操作成功",
    "data": {
        "roomId": 1,
        "roomCode": "ROOM001",
        "roomName": "测试房间",
        "ownerId": 1,
        "maxPlayers": 10,
        "status": 0,
        "createdAt": "2026-01-28 15:30:00",
        "closedAt": null
    }
}
```

---

### 2.5 根据房间代码查询房间

**接口地址**: `/room/getByRoomCode`

**请求方式**: `GET`

**请求参数**:

| 参数名   | 类型   | 必填 | 说明     |
| -------- | ------ | ---- | -------- |
| roomCode | String | 是   | 房间代码 |

**请求示例**:

```
GET /room/getByRoomCode?roomCode=ROOM001
```

**响应示例**:

```json
{
    "code": 200,
    "message": "操作成功",
    "data": {
        "roomId": 1,
        "roomCode": "ROOM001",
        "roomName": "测试房间",
        "ownerId": 1,
        "maxPlayers": 10,
        "status": 0,
        "createdAt": "2026-01-28 15:30:00",
        "closedAt": null
    }
}
```

---

### 2.6 查询所有房间

**接口地址**: `/room/getAll`

**请求方式**: `GET`

**请求参数**: 无

**请求示例**:

```
GET /room/getAll
```

**响应示例**:

```json
{
    "code": 200,
    "message": "操作成功",
    "data": [
        {
            "roomId": 1,
            "roomCode": "ROOM001",
            "roomName": "测试房间",
            "ownerId": 1,
            "maxPlayers": 10,
            "status": 0,
            "createdAt": "2026-01-28 15:30:00",
            "closedAt": null
        }
    ]
}
```

---

### 2.7 根据房主ID查询房间

**接口地址**: `/room/getByOwnerId`

**请求方式**: `GET`

**请求参数**:

| 参数名  | 类型    | 必填 | 说明       |
| ------- | ------- | ---- | ---------- |
| ownerId | Integer | 是   | 房主用户ID |

**请求示例**:

```
GET /room/getByOwnerId?ownerId=1
```

**响应示例**:

```json
{
    "code": 200,
    "message": "操作成功",
    "data": [
        {
            "roomId": 1,
            "roomCode": "ROOM001",
            "roomName": "测试房间",
            "ownerId": 1,
            "maxPlayers": 10,
            "status": 0,
            "createdAt": "2026-01-28 15:30:00",
            "closedAt": null
        }
    ]
}
```

---

### 2.8 根据状态查询房间

**接口地址**: `/room/getByStatus`

**请求方式**: `GET`

**请求参数**:

| 参数名 | 类型    | 必填 | 说明                             |
| ------ | ------- | ---- | -------------------------------- |
| status | Integer | 是   | 状态：0-等待，1-进行中，2-已结束 |

**请求示例**:

```
GET /room/getByStatus?status=0
```

**响应示例**:

```json
{
    "code": 200,
    "message": "操作成功",
    "data": [
        {
            "roomId": 1,
            "roomCode": "ROOM001",
            "roomName": "测试房间",
            "ownerId": 1,
            "maxPlayers": 10,
            "status": 0,
            "createdAt": "2026-01-28 15:30:00",
            "closedAt": null
        }
    ]
}
```

---

### 2.9 更新房间状态

**接口地址**: `/room/updateStatus`

**请求方式**: `POST`

**请求参数**:

| 参数名 | 类型    | 必填 | 说明                             |
| ------ | ------- | ---- | -------------------------------- |
| roomId | Integer | 是   | 房间ID                           |
| status | Integer | 是   | 状态：0-等待，1-进行中，2-已结束 |

**请求示例**:

```
POST /room/updateStatus?roomId=1&status=1
```

**响应示例**:

```json
{
    "code": 200,
    "message": "更新房间状态成功",
    "data": true
}
```

---

### 2.10 关闭房间

**接口地址**: `/room/close`

**请求方式**: `POST`

**请求参数**:

| 参数名 | 类型    | 必填 | 说明   |
| ------ | ------- | ---- | ------ |
| roomId | Integer | 是   | 房间ID |

**请求示例**:

```
POST /room/close?roomId=1
```

**响应示例**:

```json
{
    "code": 200,
    "message": "关闭房间成功",
    "data": true
}
```

---

### 2.11 检查房间代码是否存在

**接口地址**: `/room/roomCodeExists`

**请求方式**: `GET`

**请求参数**:

| 参数名   | 类型   | 必填 | 说明     |
| -------- | ------ | ---- | -------- |
| roomCode | String | 是   | 房间代码 |

**请求示例**:

```
GET /room/roomCodeExists?roomCode=ROOM001
```

**响应示例**:

```json
{
    "code": 200,
    "message": "操作成功",
    "data": true
}
```

---

### 2.12 统计房间总数

**接口地址**: `/room/count`

**请求方式**: `GET`

**请求参数**: 无

**请求示例**:

```
GET /room/count
```

**响应示例**:

```json
{
    "code": 200,
    "message": "操作成功",
    "data": 5
}
```

---

## 3. 房间用户关联接口

### 3.1 用户加入房间

**接口地址**: `/roomUser/join`

**请求方式**: `POST`

**请求参数**:

| 参数名 | 类型    | 必填 | 说明                            |
| ------ | ------- | ---- | ------------------------------- |
| roomId | Integer | 是   | 房间ID                          |
| userId | Integer | 是   | 用户ID                          |
| role   | Integer | 否   | 角色：0-普通玩家，1-房主，默认0 |

**请求示例**:

```
POST /roomUser/join?roomId=1&userId=1&role=0
```

**响应示例**:

```json
{
    "code": 200,
    "message": "加入房间成功",
    "data": {
        "roomUserId": 1,
        "roomId": 1,
        "userId": 1,
        "role": 0,
        "joinTime": "2026-01-28 15:30:00",
        "leaveTime": null,
        "isActive": 1
    }
}
```

---

### 3.2 用户离开房间

**接口地址**: `/roomUser/leave`

**请求方式**: `POST`

**请求参数**:

| 参数名 | 类型    | 必填 | 说明   |
| ------ | ------- | ---- | ------ |
| roomId | Integer | 是   | 房间ID |
| userId | Integer | 是   | 用户ID |

**请求示例**:

```
POST /roomUser/leave?roomId=1&userId=1
```

**响应示例**:

```json
{
    "code": 200,
    "message": "离开房间成功",
    "data": true
}
```

---

### 3.3 删除房间用户关联

**接口地址**: `/roomUser/delete`

**请求方式**: `POST`

**请求参数**:

| 参数名     | 类型    | 必填 | 说明           |
| ---------- | ------- | ---- | -------------- |
| roomUserId | Integer | 是   | 房间用户关联ID |

**请求示例**:

```
POST /roomUser/delete?roomUserId=1
```

**响应示例**:

```json
{
    "code": 200,
    "message": "删除成功",
    "data": true
}
```

---

### 3.4 删除房间的所有用户

**接口地址**: `/roomUser/deleteByRoomId`

**请求方式**: `POST`

**请求参数**:

| 参数名 | 类型    | 必填 | 说明   |
| ------ | ------- | ---- | ------ |
| roomId | Integer | 是   | 房间ID |

**请求示例**:

```
POST /roomUser/deleteByRoomId?roomId=1
```

**响应示例**:

```json
{
    "code": 200,
    "message": "删除成功",
    "data": true
}
```

---

### 3.5 更新房间用户信息

**接口地址**: `/roomUser/update`

**请求方式**: `POST`

**Content-Type**: `application/json`

**请求参数**:

| 参数名     | 类型    | 必填 | 说明           |
| ---------- | ------- | ---- | -------------- |
| roomUserId | Integer | 是   | 房间用户关联ID |
| role       | Integer | 否   | 角色           |
| leaveTime  | String  | 否   | 离开时间       |
| isActive   | Integer | 否   | 是否在线       |

**请求示例**:

```json
{
    "roomUserId": 1,
    "role": 1,
    "isActive": 1
}
```

**响应示例**:

```json
{
    "code": 200,
    "message": "更新成功",
    "data": {
        "roomUserId": 1,
        "roomId": 1,
        "userId": 1,
        "role": 1,
        "joinTime": "2026-01-28 15:30:00",
        "leaveTime": null,
        "isActive": 1
    }
}
```

---

### 3.6 根据ID查询房间用户关联

**接口地址**: `/roomUser/getById`

**请求方式**: `GET`

**请求参数**:

| 参数名     | 类型    | 必填 | 说明           |
| ---------- | ------- | ---- | -------------- |
| roomUserId | Integer | 是   | 房间用户关联ID |

**请求示例**:

```
GET /roomUser/getById?roomUserId=1
```

**响应示例**:

```json
{
    "code": 200,
    "message": "操作成功",
    "data": {
        "roomUserId": 1,
        "roomId": 1,
        "userId": 1,
        "role": 0,
        "joinTime": "2026-01-28 15:30:00",
        "leaveTime": null,
        "isActive": 1
    }
}
```

---

### 3.7 根据房间ID和用户ID查询

**接口地址**: `/roomUser/getByRoomIdAndUserId`

**请求方式**: `GET`

**请求参数**:

| 参数名 | 类型    | 必填 | 说明   |
| ------ | ------- | ---- | ------ |
| roomId | Integer | 是   | 房间ID |
| userId | Integer | 是   | 用户ID |

**请求示例**:

```
GET /roomUser/getByRoomIdAndUserId?roomId=1&userId=1
```

**响应示例**:

```json
{
    "code": 200,
    "message": "操作成功",
    "data": {
        "roomUserId": 1,
        "roomId": 1,
        "userId": 1,
        "role": 0,
        "joinTime": "2026-01-28 15:30:00",
        "leaveTime": null,
        "isActive": 1
    }
}
```

---

### 3.8 查询房间内的所有用户

**接口地址**: `/roomUser/getByRoomId`

**请求方式**: `GET`

**请求参数**:

| 参数名 | 类型    | 必填 | 说明   |
| ------ | ------- | ---- | ------ |
| roomId | Integer | 是   | 房间ID |

**请求示例**:

```
GET /roomUser/getByRoomId?roomId=1
```

**响应示例**:

```json
{
    "code": 200,
    "message": "操作成功",
    "data": [
        {
            "roomUserId": 1,
            "roomId": 1,
            "userId": 1,
            "role": 1,
            "joinTime": "2026-01-28 15:30:00",
            "leaveTime": null,
            "isActive": 1
        },
        {
            "roomUserId": 2,
            "roomId": 1,
            "userId": 2,
            "role": 0,
            "joinTime": "2026-01-28 15:35:00",
            "leaveTime": null,
            "isActive": 1
        }
    ]
}
```

---

### 3.9 查询房间内的在线用户

**接口地址**: `/roomUser/getActiveUsers`

**请求方式**: `GET`

**请求参数**:

| 参数名 | 类型    | 必填 | 说明   |
| ------ | ------- | ---- | ------ |
| roomId | Integer | 是   | 房间ID |

**请求示例**:

```
GET /roomUser/getActiveUsers?roomId=1
```

**响应示例**:

```json
{
    "code": 200,
    "message": "操作成功",
    "data": [
        {
            "roomUserId": 1,
            "roomId": 1,
            "userId": 1,
            "role": 1,
            "joinTime": "2026-01-28 15:30:00",
            "leaveTime": null,
            "isActive": 1
        }
    ]
}
```

---

### 3.10 查询用户所在的所有房间

**接口地址**: `/roomUser/getByUserId`

**请求方式**: `GET`

**请求参数**:

| 参数名 | 类型    | 必填 | 说明   |
| ------ | ------- | ---- | ------ |
| userId | Integer | 是   | 用户ID |

**请求示例**:

```
GET /roomUser/getByUserId?userId=1
```

**响应示例**:

```json
{
    "code": 200,
    "message": "操作成功",
    "data": [
        {
            "roomUserId": 1,
            "roomId": 1,
            "userId": 1,
            "role": 1,
            "joinTime": "2026-01-28 15:30:00",
            "leaveTime": null,
            "isActive": 1
        }
    ]
}
```

---

### 3.11 更新用户在线状态

**接口地址**: `/roomUser/updateActiveStatus`

**请求方式**: `POST`

**请求参数**:

| 参数名     | 类型    | 必填 | 说明                     |
| ---------- | ------- | ---- | ------------------------ |
| roomUserId | Integer | 是   | 房间用户关联ID           |
| isActive   | Integer | 是   | 是否在线：0-离线，1-在线 |

**请求示例**:

```
POST /roomUser/updateActiveStatus?roomUserId=1&isActive=1
```

**响应示例**:

```json
{
    "code": 200,
    "message": "更新状态成功",
    "data": true
}
```

---

### 3.12 统计房间内在线用户数量

**接口地址**: `/roomUser/countActiveUsers`

**请求方式**: `GET`

**请求参数**:

| 参数名 | 类型    | 必填 | 说明   |
| ------ | ------- | ---- | ------ |
| roomId | Integer | 是   | 房间ID |

**请求示例**:

```
GET /roomUser/countActiveUsers?roomId=1
```

**响应示例**:

```json
{
    "code": 200,
    "message": "操作成功",
    "data": 3
}
```

---

### 3.13 检查用户是否在房间内

**接口地址**: `/roomUser/isUserInRoom`

**请求方式**: `GET`

**请求参数**:

| 参数名 | 类型    | 必填 | 说明   |
| ------ | ------- | ---- | ------ |
| roomId | Integer | 是   | 房间ID |
| userId | Integer | 是   | 用户ID |

**请求示例**:

```
GET /roomUser/isUserInRoom?roomId=1&userId=1
```

**响应示例**:

```json
{
    "code": 200,
    "message": "操作成功",
    "data": true
}
```

---

## 4. 游戏回合接口

### 4.1 创建游戏回合

**接口地址**: `/gameRound/create`

**请求方式**: `POST`

**请求参数**:

| 参数名 | 类型    | 必填 | 说明   |
| ------ | ------- | ---- | ------ |
| roomId | Integer | 是   | 房间ID |

**请求示例**:

```
POST /gameRound/create?roomId=1
```

**响应示例**:

```json
{
    "code": 200,
    "message": "创建游戏回合成功",
    "data": {
        "roundId": 1,
        "roomId": 1,
        "roundNumber": 1,
        "startTime": null,
        "endTime": null,
        "status": 0
    }
}
```

---

### 4.2 删除游戏回合

**接口地址**: `/gameRound/delete`

**请求方式**: `POST`

**请求参数**:

| 参数名  | 类型    | 必填 | 说明   |
| ------- | ------- | ---- | ------ |
| roundId | Integer | 是   | 回合ID |

**请求示例**:

```
POST /gameRound/delete?roundId=1
```

**响应示例**:

```json
{
    "code": 200,
    "message": "删除成功",
    "data": true
}
```

---

### 4.3 删除房间的所有回合

**接口地址**: `/gameRound/deleteByRoomId`

**请求方式**: `POST`

**请求参数**:

| 参数名 | 类型    | 必填 | 说明   |
| ------ | ------- | ---- | ------ |
| roomId | Integer | 是   | 房间ID |

**请求示例**:

```
POST /gameRound/deleteByRoomId?roomId=1
```

**响应示例**:

```json
{
    "code": 200,
    "message": "删除成功",
    "data": true
}
```

---

### 4.4 更新游戏回合

**接口地址**: `/gameRound/update`

**请求方式**: `POST`

**Content-Type**: `application/json`

**请求参数**:

| 参数名    | 类型    | 必填 | 说明                               |
| --------- | ------- | ---- | ---------------------------------- |
| roundId   | Integer | 是   | 回合ID                             |
| startTime | String  | 否   | 开始时间                           |
| endTime   | String  | 否   | 结束时间                           |
| status    | Integer | 否   | 状态：0-未开始，1-进行中，2-已结束 |

**请求示例**:

```json
{
    "roundId": 1,
    "status": 1
}
```

**响应示例**:

```json
{
    "code": 200,
    "message": "更新成功",
    "data": {
        "roundId": 1,
        "roomId": 1,
        "roundNumber": 1,
        "startTime": "2026-01-28 15:30:00",
        "endTime": null,
        "status": 1
    }
}
```

---

### 4.5 根据ID查询游戏回合

**接口地址**: `/gameRound/getById`

**请求方式**: `GET`

**请求参数**:

| 参数名  | 类型    | 必填 | 说明   |
| ------- | ------- | ---- | ------ |
| roundId | Integer | 是   | 回合ID |

**请求示例**:

```
GET /gameRound/getById?roundId=1
```

**响应示例**:

```json
{
    "code": 200,
    "message": "操作成功",
    "data": {
        "roundId": 1,
        "roomId": 1,
        "roundNumber": 1,
        "startTime": null,
        "endTime": null,
        "status": 0
    }
}
```

---

### 4.6 根据房间ID和回合编号查询

**接口地址**: `/gameRound/getByRoomIdAndRoundNumber`

**请求方式**: `GET`

**请求参数**:

| 参数名      | 类型    | 必填 | 说明     |
| ----------- | ------- | ---- | -------- |
| roomId      | Integer | 是   | 房间ID   |
| roundNumber | Integer | 是   | 回合编号 |

**请求示例**:

```
GET /gameRound/getByRoomIdAndRoundNumber?roomId=1&roundNumber=1
```

**响应示例**:

```json
{
    "code": 200,
    "message": "操作成功",
    "data": {
        "roundId": 1,
        "roomId": 1,
        "roundNumber": 1,
        "startTime": null,
        "endTime": null,
        "status": 0
    }
}
```

---

### 4.7 查询房间的所有回合

**接口地址**: `/gameRound/getByRoomId`

**请求方式**: `GET`

**请求参数**:

| 参数名 | 类型    | 必填 | 说明   |
| ------ | ------- | ---- | ------ |
| roomId | Integer | 是   | 房间ID |

**请求示例**:

```
GET /gameRound/getByRoomId?roomId=1
```

**响应示例**:

```json
{
    "code": 200,
    "message": "操作成功",
    "data": [
        {
            "roundId": 1,
            "roomId": 1,
            "roundNumber": 1,
            "startTime": "2026-01-28 15:30:00",
            "endTime": "2026-01-28 16:00:00",
            "status": 2
        },
        {
            "roundId": 2,
            "roomId": 1,
            "roundNumber": 2,
            "startTime": null,
            "endTime": null,
            "status": 0
        }
    ]
}
```

---

### 4.8 根据状态查询回合列表

**接口地址**: `/gameRound/getByStatus`

**请求方式**: `GET`

**请求参数**:

| 参数名 | 类型    | 必填 | 说明                               |
| ------ | ------- | ---- | ---------------------------------- |
| status | Integer | 是   | 状态：0-未开始，1-进行中，2-已结束 |

**请求示例**:

```
GET /gameRound/getByStatus?status=1
```

**响应示例**:

```json
{
    "code": 200,
    "message": "操作成功",
    "data": [
        {
            "roundId": 1,
            "roomId": 1,
            "roundNumber": 1,
            "startTime": "2026-01-28 15:30:00",
            "endTime": null,
            "status": 1
        }
    ]
}
```

---

### 4.9 查询房间的最新回合

**接口地址**: `/gameRound/getLatest`

**请求方式**: `GET`

**请求参数**:

| 参数名 | 类型    | 必填 | 说明   |
| ------ | ------- | ---- | ------ |
| roomId | Integer | 是   | 房间ID |

**请求示例**:

```
GET /gameRound/getLatest?roomId=1
```

**响应示例**:

```json
{
    "code": 200,
    "message": "操作成功",
    "data": {
        "roundId": 2,
        "roomId": 1,
        "roundNumber": 2,
        "startTime": null,
        "endTime": null,
        "status": 0
    }
}
```

---

### 4.10 开始游戏回合

**接口地址**: `/gameRound/start`

**请求方式**: `POST`

**请求参数**:

| 参数名  | 类型    | 必填 | 说明   |
| ------- | ------- | ---- | ------ |
| roundId | Integer | 是   | 回合ID |

**请求示例**:

```
POST /gameRound/start?roundId=1
```

**响应示例**:

```json
{
    "code": 200,
    "message": "回合开始成功",
    "data": true
}
```

---

### 4.11 结束游戏回合

**接口地址**: `/gameRound/end`

**请求方式**: `POST`

**请求参数**:

| 参数名  | 类型    | 必填 | 说明   |
| ------- | ------- | ---- | ------ |
| roundId | Integer | 是   | 回合ID |

**请求示例**:

```
POST /gameRound/end?roundId=1
```

**响应示例**:

```json
{
    "code": 200,
    "message": "回合结束成功",
    "data": true
}
```

---

### 4.12 更新回合状态

**接口地址**: `/gameRound/updateStatus`

**请求方式**: `POST`

**请求参数**:

| 参数名  | 类型    | 必填 | 说明                               |
| ------- | ------- | ---- | ---------------------------------- |
| roundId | Integer | 是   | 回合ID                             |
| status  | Integer | 是   | 状态：0-未开始，1-进行中，2-已结束 |

**请求示例**:

```
POST /gameRound/updateStatus?roundId=1&status=1
```

**响应示例**:

```json
{
    "code": 200,
    "message": "更新状态成功",
    "data": true
}
```

---

### 4.13 统计房间的回合数量

**接口地址**: `/gameRound/count`

**请求方式**: `GET`

**请求参数**:

| 参数名 | 类型    | 必填 | 说明   |
| ------ | ------- | ---- | ------ |
| roomId | Integer | 是   | 房间ID |

**请求示例**:

```
GET /gameRound/count?roomId=1
```

**响应示例**:

```json
{
    "code": 200,
    "message": "操作成功",
    "data": 5
}
```

---

### 4.14 获取房间的最大回合编号

**接口地址**: `/gameRound/getMaxRoundNumber`

**请求方式**: `GET`

**请求参数**:

| 参数名 | 类型    | 必填 | 说明   |
| ------ | ------- | ---- | ------ |
| roomId | Integer | 是   | 房间ID |

**请求示例**:

```
GET /gameRound/getMaxRoundNumber?roomId=1
```

**响应示例**:

```json
{
    "code": 200,
    "message": "操作成功",
    "data": 5
}
```

---

## 5. 游戏结果接口

### 5.1 创建游戏结果

**接口地址**: `/gameResult/create`

**请求方式**: `POST`

**Content-Type**: `application/json`

**请求参数**:

| 参数名      | 类型    | 必填 | 说明             |
| ----------- | ------- | ---- | ---------------- |
| roundId     | Integer | 是   | 回合ID           |
| userId      | Integer | 是   | 用户ID           |
| amount      | Number  | 否   | 金额/分数，默认0 |
| description | String  | 否   | 结果描述         |

**请求示例**:

```json
{
    "roundId": 1,
    "userId": 1,
    "amount": 100.50,
    "description": "获胜"
}
```

**响应示例**:

```json
{
    "code": 200,
    "message": "创建游戏结果成功",
    "data": {
        "resultId": 1,
        "roundId": 1,
        "userId": 1,
        "amount": 100.50,
        "description": "获胜"
    }
}
```

---

### 5.2 删除游戏结果

**接口地址**: `/gameResult/delete`

**请求方式**: `POST`

**请求参数**:

| 参数名   | 类型    | 必填 | 说明   |
| -------- | ------- | ---- | ------ |
| resultId | Integer | 是   | 结果ID |

**请求示例**:

```
POST /gameResult/delete?resultId=1
```

**响应示例**:

```json
{
    "code": 200,
    "message": "删除成功",
    "data": true
}
```

---

### 5.3 删除回合的所有结果

**接口地址**: `/gameResult/deleteByRoundId`

**请求方式**: `POST`

**请求参数**:

| 参数名  | 类型    | 必填 | 说明   |
| ------- | ------- | ---- | ------ |
| roundId | Integer | 是   | 回合ID |

**请求示例**:

```
POST /gameResult/deleteByRoundId?roundId=1
```

**响应示例**:

```json
{
    "code": 200,
    "message": "删除成功",
    "data": true
}
```

---

### 5.4 更新游戏结果

**接口地址**: `/gameResult/update`

**请求方式**: `POST`

**Content-Type**: `application/json`

**请求参数**:

| 参数名      | 类型    | 必填 | 说明      |
| ----------- | ------- | ---- | --------- |
| resultId    | Integer | 是   | 结果ID    |
| amount      | Number  | 否   | 金额/分数 |
| description | String  | 否   | 结果描述  |

**请求示例**:

```json
{
    "resultId": 1,
    "amount": 150.00,
    "description": "大获全胜"
}
```

**响应示例**:

```json
{
    "code": 200,
    "message": "更新成功",
    "data": {
        "resultId": 1,
        "roundId": 1,
        "userId": 1,
        "amount": 150.00,
        "description": "大获全胜"
    }
}
```

---

### 5.5 根据ID查询游戏结果

**接口地址**: `/gameResult/getById`

**请求方式**: `GET`

**请求参数**:

| 参数名   | 类型    | 必填 | 说明   |
| -------- | ------- | ---- | ------ |
| resultId | Integer | 是   | 结果ID |

**请求示例**:

```
GET /gameResult/getById?resultId=1
```

**响应示例**:

```json
{
    "code": 200,
    "message": "操作成功",
    "data": {
        "resultId": 1,
        "roundId": 1,
        "userId": 1,
        "amount": 100.50,
        "description": "获胜"
    }
}
```

---

### 5.6 根据回合ID查询所有结果

**接口地址**: `/gameResult/getByRoundId`

**请求方式**: `GET`

**请求参数**:

| 参数名  | 类型    | 必填 | 说明   |
| ------- | ------- | ---- | ------ |
| roundId | Integer | 是   | 回合ID |

**请求示例**:

```
GET /gameResult/getByRoundId?roundId=1
```

**响应示例**:

```json
{
    "code": 200,
    "message": "操作成功",
    "data": [
        {
            "resultId": 1,
            "roundId": 1,
            "userId": 1,
            "amount": 100.50,
            "description": "获胜"
        },
        {
            "resultId": 2,
            "roundId": 1,
            "userId": 2,
            "amount": -50.25,
            "description": "失败"
        }
    ]
}
```

---

### 5.7 根据用户ID查询所有结果

**接口地址**: `/gameResult/getByUserId`

**请求方式**: `GET`

**请求参数**:

| 参数名 | 类型    | 必填 | 说明   |
| ------ | ------- | ---- | ------ |
| userId | Integer | 是   | 用户ID |

**请求示例**:

```
GET /gameResult/getByUserId?userId=1
```

**响应示例**:

```json
{
    "code": 200,
    "message": "操作成功",
    "data": [
        {
            "resultId": 1,
            "roundId": 1,
            "userId": 1,
            "amount": 100.50,
            "description": "获胜"
        },
        {
            "resultId": 3,
            "roundId": 2,
            "userId": 1,
            "amount": 50.00,
            "description": "获胜"
        }
    ]
}
```

---

### 5.8 根据回合ID和用户ID查询结果

**接口地址**: `/gameResult/getByRoundIdAndUserId`

**请求方式**: `GET`

**请求参数**:

| 参数名  | 类型    | 必填 | 说明   |
| ------- | ------- | ---- | ------ |
| roundId | Integer | 是   | 回合ID |
| userId  | Integer | 是   | 用户ID |

**请求示例**:

```
GET /gameResult/getByRoundIdAndUserId?roundId=1&userId=1
```

**响应示例**:

```json
{
    "code": 200,
    "message": "操作成功",
    "data": {
        "resultId": 1,
        "roundId": 1,
        "userId": 1,
        "amount": 100.50,
        "description": "获胜"
    }
}
```

---

### 5.9 查询用户在特定房间的所有结果

**接口地址**: `/gameResult/getByRoomIdAndUserId`

**请求方式**: `GET`

**请求参数**:

| 参数名 | 类型    | 必填 | 说明   |
| ------ | ------- | ---- | ------ |
| roomId | Integer | 是   | 房间ID |
| userId | Integer | 是   | 用户ID |

**请求示例**:

```
GET /gameResult/getByRoomIdAndUserId?roomId=1&userId=1
```

**响应示例**:

```json
{
    "code": 200,
    "message": "操作成功",
    "data": [
        {
            "resultId": 1,
            "roundId": 1,
            "userId": 1,
            "amount": 100.50,
            "description": "获胜"
        },
        {
            "resultId": 3,
            "roundId": 2,
            "userId": 1,
            "amount": 50.00,
            "description": "获胜"
        }
    ]
}
```

---

### 5.10 统计用户的总分/总金额

**接口地址**: `/gameResult/getTotalAmountByUserId`

**请求方式**: `GET`

**请求参数**:

| 参数名 | 类型    | 必填 | 说明   |
| ------ | ------- | ---- | ------ |
| userId | Integer | 是   | 用户ID |

**请求示例**:

```
GET /gameResult/getTotalAmountByUserId?userId=1
```

**响应示例**:

```json
{
    "code": 200,
    "message": "操作成功",
    "data": 150.50
}
```

---

### 5.11 统计用户在特定房间的总分/总金额

**接口地址**: `/gameResult/getTotalAmountByRoomIdAndUserId`

**请求方式**: `GET`

**请求参数**:

| 参数名 | 类型    | 必填 | 说明   |
| ------ | ------- | ---- | ------ |
| roomId | Integer | 是   | 房间ID |
| userId | Integer | 是   | 用户ID |

**请求示例**:

```
GET /gameResult/getTotalAmountByRoomIdAndUserId?roomId=1&userId=1
```

**响应示例**:

```json
{
    "code": 200,
    "message": "操作成功",
    "data": 150.50
}
```

---

### 5.12 统计回合的结果数量

**接口地址**: `/gameResult/count`

**请求方式**: `GET`

**请求参数**:

| 参数名  | 类型    | 必填 | 说明   |
| ------- | ------- | ---- | ------ |
| roundId | Integer | 是   | 回合ID |

**请求示例**:

```
GET /gameResult/count?roundId=1
```

**响应示例**:

```json
{
    "code": 200,
    "message": "操作成功",
    "data": 4
}
```

---

## 6. 房间交易接口

### 6.1 创建交易记录

**接口地址**: `/roomTransaction/create`

**请求方式**: `POST`

**Content-Type**: `application/json`

**请求参数**:

| 参数名     | 类型    | 必填 | 说明            |
| ---------- | ------- | ---- | --------------- |
| roomId     | Integer | 是   | 房间ID          |
| fromUserId | Integer | 否   | 发起用户ID      |
| toUserId   | Integer | 否   | 接收用户ID      |
| amount     | Number  | 否   | 交易金额，默认0 |
| remark     | String  | 否   | 备注            |

**请求示例**:

```json
{
    "roomId": 1,
    "fromUserId": 1,
    "toUserId": 2,
    "amount": 50.00,
    "remark": "转账"
}
```

**响应示例**:

```json
{
    "code": 200,
    "message": "创建交易记录成功",
    "data": {
        "transactionId": 1,
        "roomId": 1,
        "fromUserId": 1,
        "toUserId": 2,
        "amount": 50.00,
        "transactionTime": "2026-01-28 15:30:00",
        "remark": "转账"
    }
}
```

---

### 6.2 删除交易记录

**接口地址**: `/roomTransaction/delete`

**请求方式**: `POST`

**请求参数**:

| 参数名        | 类型    | 必填 | 说明   |
| ------------- | ------- | ---- | ------ |
| transactionId | Integer | 是   | 交易ID |

**请求示例**:

```
POST /roomTransaction/delete?transactionId=1
```

**响应示例**:

```json
{
    "code": 200,
    "message": "删除成功",
    "data": true
}
```

---

### 6.3 删除房间的所有交易记录

**接口地址**: `/roomTransaction/deleteByRoomId`

**请求方式**: `POST`

**请求参数**:

| 参数名 | 类型    | 必填 | 说明   |
| ------ | ------- | ---- | ------ |
| roomId | Integer | 是   | 房间ID |

**请求示例**:

```
POST /roomTransaction/deleteByRoomId?roomId=1
```

**响应示例**:

```json
{
    "code": 200,
    "message": "删除成功",
    "data": true
}
```

---

### 6.4 更新交易记录

**接口地址**: `/roomTransaction/update`

**请求方式**: `POST`

**Content-Type**: `application/json`

**请求参数**:

| 参数名        | 类型    | 必填 | 说明     |
| ------------- | ------- | ---- | -------- |
| transactionId | Integer | 是   | 交易ID   |
| amount        | Number  | 否   | 交易金额 |
| remark        | String  | 否   | 备注     |

**请求示例**:

```json
{
    "transactionId": 1,
    "amount": 60.00,
    "remark": "更新备注"
}
```

**响应示例**:

```json
{
    "code": 200,
    "message": "更新成功",
    "data": {
        "transactionId": 1,
        "roomId": 1,
        "fromUserId": 1,
        "toUserId": 2,
        "amount": 60.00,
        "transactionTime": "2026-01-28 15:30:00",
        "remark": "更新备注"
    }
}
```

---

### 6.5 根据ID查询交易记录

**接口地址**: `/roomTransaction/getById`

**请求方式**: `GET`

**请求参数**:

| 参数名        | 类型    | 必填 | 说明   |
| ------------- | ------- | ---- | ------ |
| transactionId | Integer | 是   | 交易ID |

**请求示例**:

```
GET /roomTransaction/getById?transactionId=1
```

**响应示例**:

```json
{
    "code": 200,
    "message": "操作成功",
    "data": {
        "transactionId": 1,
        "roomId": 1,
        "fromUserId": 1,
        "toUserId": 2,
        "amount": 50.00,
        "transactionTime": "2026-01-28 15:30:00",
        "remark": "转账"
    }
}
```

---

### 6.6 根据房间ID查询所有交易

**接口地址**: `/roomTransaction/getByRoomId`

**请求方式**: `GET`

**请求参数**:

| 参数名 | 类型    | 必填 | 说明   |
| ------ | ------- | ---- | ------ |
| roomId | Integer | 是   | 房间ID |

**请求示例**:

```
GET /roomTransaction/getByRoomId?roomId=1
```

**响应示例**:

```json
{
    "code": 200,
    "message": "操作成功",
    "data": [
        {
            "transactionId": 1,
            "roomId": 1,
            "fromUserId": 1,
            "toUserId": 2,
            "amount": 50.00,
            "transactionTime": "2026-01-28 15:30:00",
            "remark": "转账"
        },
        {
            "transactionId": 2,
            "roomId": 1,
            "fromUserId": 2,
            "toUserId": 3,
            "amount": 30.00,
            "transactionTime": "2026-01-28 15:35:00",
            "remark": "还钱"
        }
    ]
}
```

---

### 6.7 根据发起用户ID查询交易

**接口地址**: `/roomTransaction/getByFromUserId`

**请求方式**: `GET`

**请求参数**:

| 参数名     | 类型    | 必填 | 说明       |
| ---------- | ------- | ---- | ---------- |
| fromUserId | Integer | 是   | 发起用户ID |

**请求示例**:

```
GET /roomTransaction/getByFromUserId?fromUserId=1
```

**响应示例**:

```json
{
    "code": 200,
    "message": "操作成功",
    "data": [
        {
            "transactionId": 1,
            "roomId": 1,
            "fromUserId": 1,
            "toUserId": 2,
            "amount": 50.00,
            "transactionTime": "2026-01-28 15:30:00",
            "remark": "转账"
        }
    ]
}
```

---

### 6.8 根据接收用户ID查询交易

**接口地址**: `/roomTransaction/getByToUserId`

**请求方式**: `GET`

**请求参数**:

| 参数名   | 类型    | 必填 | 说明       |
| -------- | ------- | ---- | ---------- |
| toUserId | Integer | 是   | 接收用户ID |

**请求示例**:

```
GET /roomTransaction/getByToUserId?toUserId=2
```

**响应示例**:

```json
{
    "code": 200,
    "message": "操作成功",
    "data": [
        {
            "transactionId": 1,
            "roomId": 1,
            "fromUserId": 1,
            "toUserId": 2,
            "amount": 50.00,
            "transactionTime": "2026-01-28 15:30:00",
            "remark": "转账"
        }
    ]
}
```

---

### 6.9 查询用户的所有交易（发起或接收）

**接口地址**: `/roomTransaction/getByUserId`

**请求方式**: `GET`

**请求参数**:

| 参数名 | 类型    | 必填 | 说明   |
| ------ | ------- | ---- | ------ |
| userId | Integer | 是   | 用户ID |

**请求示例**:

```
GET /roomTransaction/getByUserId?userId=1
```

**响应示例**:

```json
{
    "code": 200,
    "message": "操作成功",
    "data": [
        {
            "transactionId": 1,
            "roomId": 1,
            "fromUserId": 1,
            "toUserId": 2,
            "amount": 50.00,
            "transactionTime": "2026-01-28 15:30:00",
            "remark": "转账"
        },
        {
            "transactionId": 3,
            "roomId": 1,
            "fromUserId": 3,
            "toUserId": 1,
            "amount": 20.00,
            "transactionTime": "2026-01-28 15:40:00",
            "remark": "收款"
        }
    ]
}
```

---

### 6.10 查询房间内用户的所有交易

**接口地址**: `/roomTransaction/getByRoomIdAndUserId`

**请求方式**: `GET`

**请求参数**:

| 参数名 | 类型    | 必填 | 说明   |
| ------ | ------- | ---- | ------ |
| roomId | Integer | 是   | 房间ID |
| userId | Integer | 是   | 用户ID |

**请求示例**:

```
GET /roomTransaction/getByRoomIdAndUserId?roomId=1&userId=1
```

**响应示例**:

```json
{
    "code": 200,
    "message": "操作成功",
    "data": [
        {
            "transactionId": 1,
            "roomId": 1,
            "fromUserId": 1,
            "toUserId": 2,
            "amount": 50.00,
            "transactionTime": "2026-01-28 15:30:00",
            "remark": "转账"
        }
    ]
}
```

---

### 6.11 统计房间的交易总额

**接口地址**: `/roomTransaction/getTotalAmountByRoomId`

**请求方式**: `GET`

**请求参数**:

| 参数名 | 类型    | 必填 | 说明   |
| ------ | ------- | ---- | ------ |
| roomId | Integer | 是   | 房间ID |

**请求示例**:

```
GET /roomTransaction/getTotalAmountByRoomId?roomId=1
```

**响应示例**:

```json
{
    "code": 200,
    "message": "操作成功",
    "data": 100.00
}
```

---

### 6.12 统计用户发起的交易总额

**接口地址**: `/roomTransaction/getTotalAmountByFromUserId`

**请求方式**: `GET`

**请求参数**:

| 参数名 | 类型    | 必填 | 说明   |
| ------ | ------- | ---- | ------ |
| userId | Integer | 是   | 用户ID |

**请求示例**:

```
GET /roomTransaction/getTotalAmountByFromUserId?userId=1
```

**响应示例**:

```json
{
    "code": 200,
    "message": "操作成功",
    "data": 50.00
}
```

---

### 6.13 统计用户接收的交易总额

**接口地址**: `/roomTransaction/getTotalAmountByToUserId`

**请求方式**: `GET`

**请求参数**:

| 参数名 | 类型    | 必填 | 说明   |
| ------ | ------- | ---- | ------ |
| userId | Integer | 是   | 用户ID |

**请求示例**:

```
GET /roomTransaction/getTotalAmountByToUserId?userId=2
```

**响应示例**:

```json
{
    "code": 200,
    "message": "操作成功",
    "data": 50.00
}
```

---

### 6.14 统计房间的交易数量

**接口地址**: `/roomTransaction/count`

**请求方式**: `GET`

**请求参数**:

| 参数名 | 类型    | 必填 | 说明   |
| ------ | ------- | ---- | ------ |
| roomId | Integer | 是   | 房间ID |

**请求示例**:

```
GET /roomTransaction/count?roomId=1
```

**响应示例**:

```json
{
    "code": 200,
    "message": "操作成功",
    "data": 5
}
```

---

## 附录

### A. 枚举值说明

#### 性别 (gender)

| 值   | 说明 |
| ---- | ---- |
| 0    | 未知 |
| 1    | 男   |
| 2    | 女   |

#### 房间状态 (room.status)

| 值   | 说明   |
| ---- | ------ |
| 0    | 等待中 |
| 1    | 进行中 |
| 2    | 已结束 |

#### 用户角色 (roomUser.role)

| 值   | 说明     |
| ---- | -------- |
| 0    | 普通玩家 |
| 1    | 房主     |

#### 在线状态 (roomUser.isActive)

| 值   | 说明 |
| ---- | ---- |
| 0    | 离线 |
| 1    | 在线 |

#### 回合状态 (gameRound.status)

| 值   | 说明   |
| ---- | ------ |
| 0    | 未开始 |
| 1    | 进行中 |
| 2    | 已结束 |

---

### B. 错误码说明

| 错误码 | 说明           | 解决方案                           |
| ------ | -------------- | ---------------------------------- |
| 200    | 操作成功       | -                                  |
| 400    | 请求参数错误   | 检查请求参数是否完整、类型是否正确 |
| 500    | 服务器内部错误 | 查看服务器日志，联系管理员         |

---

### C. 测试建议

#### 推荐测试工具

- **Postman**: 图形化界面，方便调试
- **Apifox**: 国产API工具，支持中文
- **curl**: 命令行工具，适合脚本化测试

#### 测试流程建议

1. **创建基础数据**
   - 创建用户
   - 创建房间

2. **测试房间功能**
   - 用户加入房间
   - 查询房间用户
   - 更新用户状态

3. **测试游戏流程**
   - 创建游戏回合
   - 开始回合
   - 记录游戏结果
   - 结束回合

4. **测试交易功能**
   - 创建交易记录
   - 查询交易历史
   - 统计交易金额

---

### D. 常见问题

**Q: 为什么POST请求返回"Required request body is missing"?**

A: 需要确保：

1. Content-Type设置为`application/json`
2. 请求体包含有效的JSON数据
3. JSON字段名称与实体类属性名称一致

**Q: 时间字段格式是什么?**

A: 统一使用`yyyy-MM-dd HH:mm:ss`格式，例如：`2026-01-28 15:30:00`

**Q: 金额字段是什么类型?**

A: 使用`BigDecimal`类型，支持小数点后两位，例如：`100.50`

**Q: 如何测试完整的游戏流程?**

A: 按照以下顺序：

1. 创建用户
2. 创建房间
3. 用户加入房间
4. 创建游戏回合
5. 开始回合
6. 记录游戏结果
7. 结束回合
8. 创建交易记录（如果需要）

---

**文档版本**: v1.0  
**最后更新**: 2026-01-28  
**维护者**: [LyMarKs](https://gitee.com/LyMarKs)、[希耶斯塔](https://gitee.com/heyesta)

