// Boss AI web-view 套壳壳页：整个小程序只有这一个全屏 web-view
const DEFAULT_URL = 'https://ai.tybossai.com/mobile/';

Page({
  data: { url: DEFAULT_URL },

  onLoad(options) {
    const raw = options && options.url ? options.url : '';
    if (!raw) return;
    try {
      const decoded = decodeURIComponent(raw);
      if (/^https:\/\//.test(decoded)) this.setData({ url: decoded });
    } catch (e) {}
  },

  onWebLoad() { /* 页面加载完成 */ },
  onWebError() { /* 域名未配置为业务域名时会触发错误 */ },

  onShareAppMessage() {
    return { title: 'Boss AI 创作平台', path: '/pages/webview/index' };
  }
});
