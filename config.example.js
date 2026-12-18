// =============================================================
// 校园小店 · 全局配置（模板）
// 使用方法：复制本文件并重命名为 config.js，再填入你自己的钉钉 Webhook。
// config.js 已被 .gitignore 忽略，不会被提交到仓库。
// =============================================================

// 钉钉群机器人 Webhook 地址（必填）
// 形如 https://oapi.dingtalk.com/robot/send?access_token=xxxxxxx
window.DINGTALK_WEBHOOK = 'https://oapi.dingtalk.com/robot/send?access_token=YOUR_ACCESS_TOKEN';

// 钉钉机器人「自定义关键词」（必填，需与机器人安全设置里填的一致）
// 每条消息内容里都会带上这个词，否则机器人拒收。
window.DINGTALK_KEYWORD = '订单';
