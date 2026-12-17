# 更新记录 · Changelog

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
