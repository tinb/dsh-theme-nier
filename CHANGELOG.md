# 更新记录 · Changelog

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
