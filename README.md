<div align="center">

<img src="./icon.svg" alt="BiliSearchPurify Logo" width="96" height="96" />

# BiliSearchPurify

**零页面侵入的 B站搜索页（`search.bilibili.com`）净化、去个性化与无感瀑布流脚本**

![Version](https://img.shields.io/badge/version-0.4.3-00AEEC?style=flat-square)
![Platform](https://img.shields.io/badge/site-search.bilibili.com-FB7299?style=flat-square)
![Userscript](https://img.shields.io/badge/userscript-Tampermonkey%20%7C%20Violentmonkey-333333?style=flat-square)
![License](https://img.shields.io/badge/license-MIT-2EA44F?style=flat-square)

</div>

---

## 核心特性

- **旧版真实召回**：在「综合排序」下绕过 B站热门灌水推荐（`hit_columns: []`），改用无灌水的真实召回并按经典相关度重排，让搜索回归“搜什么出什么”。
- **匿名去个性化**：拦截搜索接口，通过 `GM_xmlhttpRequest({ anonymous: true })` + 独立游客 `buvid3/buvid4` 拉取无账号画像的中立搜索结果——无需清除 Cookie，也不影响当前登录态。
- **自适应分辨率补位 + 无感无限瀑布流**：
  - 追加卡片直接继承 B站原生响应式列宽类，随屏幕分辨率与窗口缩放自动对齐，绝不破坏顶部 UP主推荐排版。
  - 过滤广告/灌水后卡片自动前移补位，不留空洞。
  - 后台静默预取下一页数据并预热封面图，滚动接近底部时 **0ms 无感瞬间插入**，正常浏览全程无转圈干扰。
- **独立卡片过滤与保留**：广告推广、课堂/付费课程、直播间混排、顶部影视/番剧/短剧大卡、顶部 UP主推荐卡均支持各自独立开关（默认保留 UP主推荐）。
- **零侵入可视化设置面板**：平时不在页面上添加任何悬浮按钮或横幅；点击油猴菜单中的「⚙️ 打开可视化设置面板」即可从右侧滑出 Shadow DOM 隔离的毛玻璃抽屉，自动适配 B站深/浅色主题，修改后自动保存并实时生效 / 自动刷新。

---

## 安装与使用

1. 安装浏览器脚本管理器：[Tampermonkey](https://www.tampermonkey.net/) 或 [Violentmonkey](https://violentmonkey.github.io/)。
2. 新建脚本，将 [bili-search-purify.user.js](./bili-search-purify.user.js) 的完整内容粘贴进去并保存。
3. 打开任意 `https://search.bilibili.com/` 页面即可自动生效。
4. 点击浏览器右上角油猴扩展图标，选择 **「⚙️ 打开可视化设置面板」** 即可随时调节各项开关与每批加载条数（按 `Esc` 或点击面板外空白处关闭）。

---

## 设置面板一览

| 分组 | 选项 | 默认值 | 说明 |
| :--- | :--- | :---: | :--- |
| **瀑布流与加载** | 丝滑无限瀑布流（默认） | 开启 | 自动跟随网页分辨率补位，后台静默预取下一页，提前 1600px 无感插入 |
| | 每批加载条数 | `30` 条 | 支持 12~50 条自由拖动及 24/30/36/42/48 快捷预设 |
| **召回与排序** | 旧版真实召回 | 开启 | 综合排序绕过热门灌水，改用真实召回并按经典相关度重排 |
| | 匿名去个性化搜索 | 开启 | 剥离登录态 Cookie 画像，以独立游客身份拉取中立结果 |
| | 过滤灌水热门推荐 | 开启 | 剔除 B站混入搜索结果的无关热门推荐卡片 |
| | 严格关键词匹配 | 关闭 | 仅保留标题/标签/UP主完整包含搜索词的结果（支持 `-排除词`） |
| **卡片过滤与保留** | 去除顶部 UP主推荐卡 | 关闭 | 默认**保留**顶部 UP主推荐且不影响其排版；开启后隐藏 |
| | 去除顶部影视/番剧/短剧大卡 | 开启 | 隐藏综合搜索顶部的 PGC/短剧大横卡；关闭即可保留 |
| | 去除广告推广卡 | 开启 | 过滤搜索结果中的商业推广与广告卡片 |
| | 去除课堂/付费课程 | 开启 | 隐藏 B站课堂等付费课程卡片 |
| | 去除直播间混排 | 开启 | 过滤混排在视频列表中的直播间卡片 |
| | 去除搜索框热搜推荐 | 开启 | 清除搜索框默认推荐词并隐藏下拉热搜榜 |
| **调试与维护** | 控制台调试日志 | 关闭 | 在开发者工具 Console 输出详细拦截与重排日志 |
| | 重置游客身份 (`buvid`) / 恢复默认设置 | 按钮 | 一键刷新游客标识或还原全部默认配置 |

---

## 隐私与实现说明

- **纯本地运行**：脚本仅与 B站官方接口（`api.bilibili.com`）通信，不上传任何数据到第三方服务器。
- **样式完全隔离**：设置面板使用 `Shadow DOM` 独立挂载在 `document.documentElement`，不污染搜索页 DOM，也不会在 SPA 路由切换时被卸载。
- **不干扰登录态**：匿名去个性化仅通过油猴沙箱的 `anonymous: true` 请求实现，不会清除你浏览器里已登录的 B站 Cookie。

---

## 开源协议

本项目基于 [MIT License](./LICENSE) 开源。
