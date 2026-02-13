# Bauhaus Poster Generator

一个基于 **包豪斯 (Bauhaus)** 和 **瑞士国际主义 (Swiss Style)** 设计风格的自动海报生成器。通过算法随机组合基础几何图形、排版和色彩，生成具有极高艺术感的装饰画或海报。

![Preview](https://github.com/user-attachments/assets/placeholder)

## ✨ 特性

- **核心生成算法**:
  - **网格系统**: 支持 3x3 和 4x4 网格布局，确保构图严谨。
  - **几何图形**: 包含矩形、圆形、半圆、扇形、三角形和线条等基础元素。
  - **随机策略**: 智能随机组合图形、颜色和旋转角度，每次生成独一无二的作品。
  - **混合模式**: 支持图形叠加效果 (Multiply/Screen)，模拟印刷质感。

- **配色方案**:
  - **Bauhaus Classic**: 经典红黄蓝黑白配色。
  - **Swiss Style**: 国际主义风格配色。
  - **Minimalist**: 极简黑白灰风格。

- **交互体验**:
  - **画廊预览**: 带阴影和透视效果的海报预览区，模拟真实挂画效果。
  - **实时控制**: 右侧控制面板可实时调整风格、配色、文字等参数。
  - **平滑动画**: 使用 Framer Motion 实现图形入场的流畅动画。

- **导出功能**:
  - 支持导出高清 **PNG** 图片。
  - 支持导出矢量 **SVG** 文件，适合打印。

## 🛠 技术栈

- **Frontend**: [React](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) + [clsx](https://github.com/lukeed/clsx)
- **Animation**: [Framer Motion](https://www.framer.com/motion/)
- **State Management**: [Zustand](https://github.com/pmndrs/zustand)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Image Export**: [html-to-image](https://github.com/bubkoo/html-to-image)
- **Build Tool**: [Vite](https://vitejs.dev/)

## 🚀 快速开始

### 1. 克隆项目

```bash
git clone https://github.com/midasgao/bauhaus-poster-gen.git
cd bauhaus-poster-gen
```

### 2. 安装依赖

```bash
npm install
```

### 3. 启动开发服务器

```bash
npm run dev
```

打开浏览器访问 `http://localhost:5173` 即可看到应用。

### 4. 构建生产版本

```bash
npm run build
```

## 📂 项目结构

```
src/
├── components/      # UI 组件
│   ├── Controls.tsx # 控制面板
│   ├── Grid.tsx     # 网格布局
│   ├── Poster.tsx   # 海报主容器
│   └── Shape.tsx    # 几何图形组件
├── utils/           # 工具函数
│   ├── generator.ts # 核心生成算法
│   └── random.ts    # 随机数辅助函数
├── store.ts         # Zustand 状态管理
├── constants.ts     # 常量定义 (配色、图形类型等)
└── types.ts         # TypeScript 类型定义
```

## 📦 部署

本项目已配置 `vercel.json`，支持一键部署到 Vercel。

1. 将代码推送到 GitHub/GitLab。
2. 在 Vercel 中导入项目。
3. 等待部署完成即可访问。

## 📄 许可证

MIT License
