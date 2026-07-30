# 折纸便笺 zhezhi-note

Windows 桌面端的个人便笺与轻量代码记录工具：以本地文件夹管理 Markdown 便笺，支持随手记录、代码格式化与贴图。

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](./LICENSE)
![Tauri 2](https://img.shields.io/badge/Tauri-2-blue)
![React 19](https://img.shields.io/badge/React-19-61dafb)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178c6)


## 功能清单

### 阶段一：可用的便笺编辑器（进行中）

- [ ] 打开本地文件夹，侧栏「便笺列表 / 文件树」切换
- [ ] 所见即所得 Markdown 编辑，可切换源码模式
- [ ] 代码块语法高亮与一键格式化（支持 Java 等常见语言）
- [ ] 图片粘贴 / 拖入自动落盘
- [ ] Ctrl+S 手动保存，可选 5 秒自动保存
- [ ] 删除便笺进入系统回收站，可还原

### 阶段二：桌面悬浮便笺

- [ ] 便笺弹出为独立悬浮窗，与主窗口实时同步
- [ ] 置顶切换（默认不置顶）

### 阶段三：搜索与标签

- [ ] 标题 / 正文关键词搜索
- [ ] 标签写入与筛选
- [ ] SQLite 可重建索引

### 阶段四：手写涂鸦

- [ ] 画布块嵌入便笺，笔触数据本地保存、可再编辑

## 技术栈

Tauri 2 · React 19 · TypeScript · Vite 7 · pnpm

## 快速开始

环境要求：Node.js ≥ 20、pnpm、Rust 工具链

```bash
pnpm install      # 安装依赖
pnpm tauri dev    # 桌面端开发调试
pnpm tauri build  # 打包桌面应用
```

## 文档

产品定位、架构决策与阶段路线见 [PRODUCT_REQUIREMENTS.md](./PRODUCT_REQUIREMENTS.md)。

## License

[MIT](./LICENSE)

