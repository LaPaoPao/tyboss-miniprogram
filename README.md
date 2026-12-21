# Boss AI 小程序 · web-view 套壳（演示）

## 结构
- `app.json` 只注册了一个页面 `pages/webview/index`，页面内只有一个 `<web-view src="{{url}}">`
- 默认加载 `https://ai.tybossai.com/mobile/`（该站已经自带移动端 750 宽适配），也支持 `?url=` 传入其它 https 地址（仅演示用）
- `project.config.json` / `project.private.config.json` 里 `urlCheck: false`：**只在开发者工具/游客模式下**跳过域名校验，方便看效果
- `appid: touristappid`（游客模式）；正式发布换成自己的小程序 AppID

## 在微信开发者工具里直接看效果
1. 打开微信开发者工具 → 导入项目 → 选择本目录（已默认游客模式，无需 AppID）
2. 详情 → 本地设置 → 勾选「不校验合法域名、web-view（业务域名）、TLS 版本以及 HTTPS 证书」
3. 模拟器会自动加载 https://ai.tybossai.com/mobile/ 的移动 H5（欢迎页/登录页）

## 真机 / 上线前必须做的事（web-view 的硬限制）
- 小程序主体必须是**企业**（个人主体看不到 web-view 能力）
- 小程序后台 → 开发管理 → 开发设置 → 业务域名：填写 `ai.tybossai.com`，按提示把校验文件放到站点根目录（`https://ai.tybossai.com/<校验文件名>.txt` 可访问），并配置 https
- 上传代码前需要在小程序后台配置 request 合法域名（H5 内的接口由 web-view 自己去请求，不受小程序域名限制）
- web-view 内**不能**使用微信登录、不能拉起小程序微信支付；支付仍会落到站点现有逻辑（PC 扫码）

## 已知限制（就是方案 A 的代价）
- web-view 页面里不能再嵌套其它 web-view，也无法调用大部分小程序原生能力
- 无法自定义 H5 页面里的导航栏颜色/标题（除非 H5 自己改）
- 无法做原生分享卡片、订阅消息、客服消息等
- 页面里的跳转使用 H5 路由（/mobile/...），在 web-view 里可用；但公众号文章等外部页面不能直接通过 web-view 打开
