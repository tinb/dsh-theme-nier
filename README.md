# NieR:Automata 主题 · DeepSeek Harness

**简体中文** · [English](README.en.md) · [下载](https://github.com/tinb/dsh-theme-nier/releases) · [更新记录](CHANGELOG.md)

一套简单的美化主题，将《尼尔：机械纪元》的菜单元素带到 DeepSeek Harness。

| 浅色 | 深色 |
| :---: | :---: |
| [![浅色主题，米色主界面和右上角的月之泪字符画](docs/screenshot-light.png)](docs/screenshot-light.png) | [![深色主题，橄榄黑主界面和右上角的月之泪字符画](docs/screenshot-dark.png)](docs/screenshot-dark.png) |

## 动态演示

![螺旋启动环转动，字符雨汇成 YoRHa 徽章，菱形指针沿侧栏移动。按钮滑过双色高亮，27 点轨道旋转，界面切换至深色模式。](docs/demo.gif)

这段演示用占位图形替代了文字，并放大了 27 点思考指示器，方便看清轨道变化。

## 界面细节

- **字符雨**　右上角的字符逐行落下，拼成 YoRHa 徽章、月之泪、Pod 042、Mama、Watcher Crest 或 Emil。每轮完成约两分钟后切换图案。
- **运行状态**　27 个点组成的轨道动画随连接、思考、搜索、工作和上下文压缩切换。保留 DSH 的状态文字。
- **导航**　菱形指针跟随会话选择，侧栏双竖线取自乐谱反复记号。按钮、菜单和头像使用方角与细线装饰。
- **启动与动效**　启动页沿用主题配色和螺旋加载环。打开系统的“减少动态效果”后，字符画和轨道指示器改为静态显示。

## 安装

适用于 DSH 的 Web 界面和使用该界面的 Desktop 客户端。开发和手动检查环境为 Windows 上的 DSH Desktop `0.3.0-rc.2`，插件声明的版本范围为 `^0.3.0-rc.2`。请先停用其他会改写配色或运行指示器的插件，避免样式重叠。

### 从 GitHub 安装

在 DSH 的插件页选择“添加插件”，输入 `github:tinb/dsh-theme-nier`。也可以在终端中运行以下命令。下文以 Desktop 为例，Web 用户请将 `desktop` 换成 `web`，自定义配置请使用实际名称。

```sh
dsh plugin --profile desktop add github:tinb/dsh-theme-nier
```

以上命令跟随默认分支。要固定版本，请使用 [Release](https://github.com/tinb/dsh-theme-nier/releases) 中带完整提交哈希的安装命令。DSH 的 Git 更新功能需要完整的 40 位提交哈希。

### 从安装包安装

从同一条 Release 下载 `.tgz` 和对应的 `.sha256`。在下载目录打开终端，无需解压。以 1.1.7 为例：

```sh
dsh plugin --profile desktop add ./dsh-theme-nier-1.1.7.tgz
```

安装后重启对应的 DSH 客户端或 Web 服务，在插件页确认主题已启用。打开 **设置 → 通用 → 外观** 切换明暗模式。

### 卸载

```sh
dsh plugin --profile desktop remove dsh-theme-nier
```

重启 DSH 以清除启动页样式。

## 兼容性与隐私

主题通过 DSH 的主题接口覆盖颜色。网格、字符画和状态指示器还依赖部分界面结构，DSH 升级后这些装饰可能失效。若遇到问题，请在 [Issues](https://github.com/tinb/dsh-theme-nier/issues) 附上 DSH 版本、操作系统、复现步骤和脱敏截图。

主题代码在本地绘制动画，读取界面状态标记。它不主动发送网络请求，也不上传对话内容。

## 开发

使用 Node.js 24、npm 和 `tar`。克隆仓库后执行 `npm test` 运行测试，执行 `npm run check` 检查语法、运行测试并生成经过校验的安装包。产物位于 `release/<版本>/`。无需安装额外依赖或构建客户端。

## AI 协作者

| 模型 | 主要分工 |
| --- | --- |
| DeepSeek V4.1 Flash | 编写基础代码 |
| Gemini 4 Neon | 修复 Bug |
| GPT 6.3 Astra | 代码审查 |

## 许可与致谢

原创代码采用 [MIT](LICENSE)。本项目为非官方同人作品，与 Square Enix、PlatinumGames、DeepSeek 或 xAI 无隶属或背书关系。轨道动画的视觉灵感来自 Grok。六幅字符画和截图不在 MIT 授权范围内，参考图来源和授权情况见[素材说明](THIRD_PARTY_NOTICES.md)。

---

如果你也喜欢《尼尔》的菜单风格，愿意把这套主题留在日常使用的 DSH 里，欢迎给[这个项目](https://github.com/tinb/dsh-theme-nier)点一颗 ⭐ **Star**。

能在 GitHub 上遇到同样喜欢这些小细节的人，就是我继续打磨这套主题的动力。谢谢你！
