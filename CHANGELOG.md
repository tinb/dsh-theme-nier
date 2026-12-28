# 更新记录 · Changelog

## 1.1.15

- 修复 DSH 0.4.0（含 rc.1）因版本声明拒绝加载主题的问题，保留原有的 0.3 支持。
- 插件页的已安装、内置和实验性条目在鼠标悬停或键盘聚焦时显示横向扫色和上下细线，并遵循系统的减少动态效果设置。
- Allow DSH 0.4.0 (including rc.1) to load the theme while retaining the existing 0.3 range.
- Add hover and keyboard focus effects to installed, built-in and experimental plugin entries. The transitions respect reduced motion.

## 1.1.12

- 修复鼠标上下跨过会话行间隙时，侧栏指针短暂跳回已选会话的问题。
- 单纯滚动时，侧栏双竖线只测量上下边界行。白花慢速旋转时降低刷新频率，画面相同时跳过文字更新。
- Fixed the sidebar pointer jumping back to the selected conversation when crossing gaps between rows.
- Scroll updates measure only the rows defining the sidebar lines’ bounds. Slow flower rotations render less often and skip unchanged text.

## 1.1.11

- 在「设置 → NieR → 装饰位置」中选择四角或自定义水平、垂直位置，默认仍为右上角。字符雨保留整列雨幕。[#1](https://github.com/tinb/dsh-theme-nier/issues/1)
- 调节时仅显示滑条，填充跟随滑块，字符画直接显示完整图像。统一使用暗橙色强调色。
- Choose any corner or use horizontal and vertical sliders under Settings → NieR → Position. The default remains top right, and rain still spans the full height.
- During adjustment, only the sliders remain visible over the conversation. Their fills follow the thumbs, and ASCII art appears fully formed. Orange accents now use a darker shade.

## 1.1.10

- 为对话根容器与主题纸面规则增加结构化 CSS Module 回退与分层解析，避免 DSH 升级重生成哈希类名后右上角白花与字符雨失效。
- 将分散的 `document.body` 与侧栏监听合并为 3 个按引用计数启停的共享观察器中心，并移除侧栏指针与双竖线的定时轮询，改为纯事件与尺寸驱动。
- Added tiered structural fallbacks for the conversation root and paper rules so DSH CSS-module hash changes no longer break the upper-right flower or ASCII rain.
- Consolidated scattered observers into three ref-counted hubs and replaced sidebar polling intervals with event- and resize-driven updates.

## 1.1.9

- NieR 设置页跟随 DSH 界面语言，支持中文、英文、日语、西班牙语、法语、德语、俄语和葡萄牙语。
- 设置页底部新增 GitHub 点星入口，点击后打开项目仓库，由用户自行确认 Star。
- NieR settings follow the DSH interface language in Chinese, English, Japanese, Spanish, French, German, Russian and Portuguese.
- Added a link at the bottom of settings that opens the repository so you can star the project on GitHub.

## 1.1.8

- 默认显示旋转的五瓣 ASCII 白花，支持导入多张图片生成字符雨，分别设置旋转速度和刷新间隔。
- 使用八个立方体展示思考、搜索、工作与连接状态，更新中英文演示与素材声明。
- Added a rotating five-petal ASCII flower, local multi-image ASCII rain and separate timing controls.
- Added eight-cube animations for thinking, searching, working and connecting. Updated the previews and notices.

## 1.1.7

- 移除 `package.json` 中的 `private` 标记，避免采用 DSH 官方索引生成器的市场跳过此版本。主题外观和运行逻辑保持不变。
- Removed the `private` flag so markets using the DSH index generator can include this version. The theme's appearance and behavior are unchanged.

## 1.1.6

- 公开包名统一为 `dsh-theme-nier`，同步 Host、Client 和 Cordis 注册信息。
- 新增中英文安装说明、打包校验和 SHA-256 校验文件。
- Renamed the package to `dsh-theme-nier` across the host, client and Cordis patch.
- Added bilingual installation guides, archive verification and SHA-256 checksums.

## 1.1.3 – 1.1.5

- 明确原创代码采用 MIT，单独说明视觉参考和素材范围。
- Documented the MIT license for original code and the separate terms for visual references.

## 1.1.1 – 1.1.2

- 修复会话指针、暗色启动页、开关滑块及头像方角。字符画会即时响应系统减少动态效果设置。
- 限制安装包内容，排除开发截图。
- Fixed session selection, dark startup styles and square corners on switches and avatars. ASCII art now responds to reduced-motion changes.
- Restricted the package contents to exclude development screenshots.
