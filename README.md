# 校园小店 · 订单记录

前台 `index.html` 收集下单信息（收货人、联系方式、配送方式、地址、备注、商品、金额），
提交时自动把订单发送到你的**钉钉群机器人**，你在钉钉里直接收到每条订单记录。

## 目录

- `index.html` —— 前台小店（下单页面）
- `config.js` —— 配置（钉钉机器人 Webhook 地址 + 关键词）
- 各 `.jpg` —— 商品图和收款码

## 部署步骤

### 1. 创建钉钉群机器人，拿到 Webhook

1. 手机/电脑打开钉钉 → 建一个群（或选已有群）。
2. 群右上角 `...` → **智能群助手** → **添加机器人** → 选「**自定义**」。
3. 起个名字（如「订单通知」）。
4. **安全设置**：勾选「**自定义关键词**」，填一个词，例如 `订单`。
   （这条关键词要和在 `config.js` 里填的 `DINGTALK_KEYWORD` 完全一致）
5. 点「完成」，复制弹出的 **Webhook 地址**，形如：
   `https://oapi.dingtalk.com/robot/send?access_token=xxxxxxx`

### 2. 填写 config.js

打开 `config.js`，填两项：

```js
window.DINGTALK_WEBHOOK = 'https://oapi.dingtalk.com/robot/send?access_token=你的token';
window.DINGTALK_KEYWORD = '订单';   // 需与机器人安全设置里的关键词一致
```

### 3. 部署到 GitHub Pages

把整个 `jingzhehe` 目录推送到 GitHub 仓库，在 **Settings → Pages** 里把 Source 设为 `main` 分支根目录。部署后访问 `https://maike-he.github.io/jingzhehe/`。

## 使用说明

- 顾客下单 → 点「提交并支付」→ 订单自动发到你的钉钉群，能看到收货人、联系方式、商品、金额、备注。
- 你（店主）在钉钉群里即可收到并查看所有订单记录。

## 常见问题

- **提交后钉钉群没收到消息**：
  - 检查 `config.js` 里 `DINGTALK_WEBHOOK` 是否填对；
  - 确认机器人还在群里；
  - 确认消息里包含「自定义关键词」（代码里已自动在开头带上 `DINGTALK_KEYWORD`）；
  - 钉钉机器人有频率限制（每分钟约 20 条），个人使用足够。
- **手机打不开页面**：`github.io` 是国外域名，手机如不能访问外网则打不开，可改用 Gitee Pages（国内）托管。
