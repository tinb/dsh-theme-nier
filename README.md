# NieR:Automata 主题 · DeepSeek Harness

**简体中文** · [English](README.en.md) · [安装](#安装) · [更新记录](CHANGELOG.md)

[![CI](https://github.com/tinb/dsh-theme-nier/actions/workflows/release.yml/badge.svg?branch=main)](https://github.com/tinb/dsh-theme-nier/actions/workflows/release.yml)
[![npm](https://img.shields.io/npm/v/dsh-theme-nier)](https://www.npmjs.com/package/dsh-theme-nier)
[![GitHub Release](https://img.shields.io/github/v/release/tinb/dsh-theme-nier)](https://github.com/tinb/dsh-theme-nier/releases/latest)
[![MIT License](https://img.shields.io/badge/license-MIT-57544a)](LICENSE)

把《尼尔：机械纪元》的视觉风格带到 DeepSeek Harness。

![螺旋启动环、旋转白花、字符雨、立方体动效和深浅模式切换](docs/demo.gif)

| 浅色模式 | 深色模式 |
| :---: | :---: |
| [![浅色主题，暖米色网格与右上角的 ASCII 白花](docs/screenshot-light.png)](docs/screenshot-light.png) | [![深色主题，橄榄黑网格与右上角的 ASCII 白花](docs/screenshot-dark.png)](docs/screenshot-dark.png) |

## 自定义装饰

右上角默认显示一朵五瓣 ASCII 白花。

打开 **设置 → NieR**，可以在旋转白花和自定义字符雨之间切换。

在 **设置 → NieR → 装饰位置** 选择四角之一，或选择 **自定义**，用水平和垂直滑块调整位置。0% 对应左边或上边，100% 对应右边或下边。位置自动保存，白花和字符画共用，字符雨仍覆盖整列。

1. 点击 **添加图片**，选择一张或多张 PNG、JPEG 或 WebP 图片，每张最大 5 MB。透明背景或高对比度图案通常更清晰。
2. 主题会在本机把图片转换成 60 列 × 30 行的字符画，自动启用字符雨。再次添加会追加到列表，重复的字符画会跳过。
3. 用 **上一张** 和 **下一张** 检查预览，点击 **移除这张** 删除当前图案。切回白花会保留列表，移除最后一张则自动恢复白花。

只有一张图时，字符雨会重复拼出同一幅图。多张图会随机轮换，刚展示过的图不会连续出现，越久没出现的图越容易被选中。

| 设置项 | 默认值 | 作用 |
| --- | --- | --- |
| 字符画刷新间隔 | 60 秒 | 字符画落定后停留多久，再开始下一轮字符雨 |
| 白花旋转一圈 | 60 秒 | 数值越大，白花转得越慢 |

两项都接受 1 到 86400 之间的整数秒。按回车或移开输入焦点即可保存。

## 运行指示器

压缩上下文时沿用 DSH 原生指示器。

![立方体动画，从左至右为思考、搜索、工作和连接](docs/activity-preview.gif)

## 界面细节

- **导航**　菱形指针跟随会话选择，侧栏双竖线取自乐谱反复记号。按钮、菜单和头像使用方角与细线装饰。
- **按钮**　在 NieR 设置页，把鼠标移到按钮上或用 Tab 键聚焦，双色背景会横向滑动，上下细线随之展开。橙色竖线标记当前模式。
- **启动与动效**　启动页沿用主题配色和螺旋加载环。打开系统的“减少动态效果”后，白花、字符画和立方体指示器改为静态显示。

## 安装

适用于 DSH 的 Web 界面和使用该界面的 Desktop 客户端。开发和手动检查环境为 Windows 上的 DSH Desktop `0.3.0-rc.2`，插件声明的版本范围为 `^0.3.0-rc.2`。请先停用其他会改写配色或运行指示器的插件，避免样式重叠。

下方命令以 `desktop` 配置为例。Web 用户请将 `desktop` 换成 `web`，自定义配置请使用实际名称。

### 从 npm 安装（推荐）

运行以下命令，从 npm 安装最新版 [dsh-theme-nier](https://www.npmjs.com/package/dsh-theme-nier)。

```sh
dsh plugin --profile desktop add dsh-theme-nier
```

### 从固定提交安装

如需固定版本，在 **插件 → 添加插件** 中粘贴下方的 GitHub 地址，或运行后面的终端命令。

```text
github:tinb/dsh-theme-nier#07af90e868e1efe0843a1bd157b0eb91b996f466
```

```sh
dsh plugin --profile desktop add github:tinb/dsh-theme-nier#07af90e868e1efe0843a1bd157b0eb91b996f466
```

### 启用主题

安装后重启对应的 DSH 客户端或 Web 服务，在插件页确认主题已启用。打开 **设置 → 通用 → 外观** 切换明暗模式。

### 卸载

```sh
dsh plugin --profile desktop remove dsh-theme-nier
```

重启 DSH 以清除启动页样式。

## 兼容性与隐私

主题通过 DSH 的主题接口覆盖颜色。网格、字符画和状态指示器还依赖部分界面结构，DSH 升级后这些装饰可能失效。若遇到问题，请在 [Issues](https://github.com/tinb/dsh-theme-nier/issues) 附上 DSH 版本、操作系统、复现步骤和脱敏截图。

主题代码在本地绘制动画，读取界面状态标记。主题不主动发送网络请求，也不上传图片或对话内容。当前客户端的本地存储只保存转换后的字符画和设置，不保存原图。字符画仍可能保留可辨认的细节，分享截图前请检查装饰区域。

## 开发

使用 Node.js 24、npm 和 `tar`。克隆仓库后执行 `npm test` 运行测试，执行 `npm run check` 检查语法、运行测试并生成经过校验的安装包。产物位于 `release/<版本>/`。无需安装额外依赖或构建客户端。

## AI 协作者

| 模型 | 主要分工 |
| --- | --- |
| DeepSeek V4.1 Flash | 编写基础代码 |
| Gemini 4 Neon | 修复 Bug |
| GPT 6.3 Astra | 代码审查 |

## 许可与致谢

原创代码采用 [MIT](LICENSE)。本项目为非官方同人作品，与 Square Enix、PlatinumGames、DeepSeek 无隶属或背书关系。关于授权范围、预览素材和自选图片，详见[第三方声明](THIRD_PARTY_NOTICES.md)。

---

如果你也喜欢《尼尔》的菜单风格，愿意把这套主题留在日常使用的 DSH 里，欢迎给[这个项目](https://github.com/tinb/dsh-theme-nier)点一颗 ⭐ **Star**。

能在 GitHub 上遇到同样喜欢这些小细节的人，就是我继续打磨这套主题的动力。谢谢你！
