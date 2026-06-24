# 时区同事地图 (Timezone Colleague Map)

> 一秒看见每位同事此刻几点

🌐 [在线体验](#部署地址) | 📖 [使用说明](#使用指南)

世界地图上你的同事正在睡觉、吃午饭还是开会，一目了然。拖一下时间轴，下周二大家一起开会该约几点，绿色高亮自己跳出来。

![预览图](./preview.png)

## 功能特性

### 🗺️ 可视化世界地图
- 基于 D3.js 的交互式世界地图
- 支持自然地球投影
- 城市标记显示同事位置，颜色编码表示状态
- 悬停/点击显示城市详情卡片
- 工作中的城市有脉冲动画效果

### ⏰ 时区状态计算
- 根据时区和工作时间判断同事状态：
  - 💼 **工作中** (绿色) - 工作时段内
  - 🏠 **下班** (蓝色) - 非工作时段
  - 😴 **睡眠中** (灰色) - 22:00-06:00
  - 🍱 **午休** (橙色) - 12:00-13:00
  - 🎉 **周末** (紫色) - 周六日
- 使用 Luxon 库精确处理时区转换，支持夏令时

### 📅 时间轴滑块
- 可拖拽时间轴，支持查看未来7天内任意时刻
- 快捷跳转按钮：现在、明天早9点、下周一早9点、下周二晚9点
- 实时显示当前查看的时间点

### 💡 会议时段推荐
- 选择参会同事后，智能计算最佳会议时段
- 遍历未来7天，每30分钟检查一次
- 显示可用人数最多的前10个时段
- 支持一键跳转到推荐时段

### 👥 同事管理
- **添加同事**：支持搜索选择城市/团队，也可自定义
- **管理面板**：查看所有同事，支持删除
- **数据导出**：支持导出为 JSON 文件备份
- **数据导入**：支持从 JSON 文件恢复数据
- **自动保存**：数据自动保存在浏览器本地，刷新不丢失

### 🔒 隐私保护
- 无需登录注册
- 所有数据存储在用户浏览器本地
- 不会上传到任何服务器

## 使用指南

### 首次使用

1. 打开网页，默认显示 15 位示例同事
2. 点击右上角 **⚙️** 按钮进入管理面板
3. 可以删除不需要的示例同事，或点击"重置为示例数据"

### 添加同事

1. 点击右上角 **➕** 按钮
2. 填写姓名、选择城市和团队
3. 设置工作时段（默认 09:00-18:00）
4. 点击"添加"完成

### 查找最佳会议时间

1. 点击顶部的当前时间区域
2. 选择要参会的同事
3. 点击"计算推荐时段"
4. 系统会显示未来7天内最适合开会的时段

### 数据备份与恢复

- **导出**：点击 **📋** 按钮，下载 `colleagues.json` 文件
- **导入**：点击 **📥** 按钮，选择之前导出的 JSON 文件

> 💡 建议定期导出数据备份，以防浏览器数据被清除

## 技术栈

| 层级 | 技术选型 |
|------|----------|
| **前端框架** | React 19 + TypeScript 5.8 |
| **构建工具** | Vite 7 |
| **地图可视化** | D3.js + TopoJSON |
| **时间处理** | Luxon |
| **样式方案** | Tailwind CSS 4.x |
| **数据存储** | localStorage |

## 本地开发

### 前置要求

- Node.js 18+
- pnpm / npm / yarn

### 安装依赖

```bash
npm install
```

### 开发模式

```bash
npm run dev
```

访问 http://localhost:1420

### 构建生产版本

```bash
npm run build
```

构建产物在 `dist` 目录

## 部署

### 部署到 Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/your-username/timezone-colleague-map)

1. Fork 本项目到你的 GitHub
2. 在 Vercel 导入该项目
3. 自动部署完成

### 部署到 Netlify

[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start)

1. Fork 本项目到你的 GitHub
2. 在 Netlify 导入该项目
3. 自动部署完成

### 部署到 GitHub Pages

1. 修改 `vite.config.ts` 中的 `base` 为你的仓库名
2. 构建后上传 `dist` 目录到 gh-pages 分支

## 项目结构

```
timezone-colleague-map/
├── src/
│   ├── components/           # React 组件
│   │   ├── WorldMap.tsx      # 世界地图
│   │   ├── Timeline.tsx      # 时间轴
│   │   ├── RecommendPanel.tsx
│   │   ├── SettingsPanel.tsx
│   │   └── AddColleaguePanel.tsx
│   ├── data/
│   │   └── cities.ts         # 预置城市和示例数据
│   ├── types/
│   │   └── index.ts          # TypeScript 类型
│   ├── utils/
│   │   └── timezone.ts       # 时区工具函数
│   ├── App.tsx               # 主应用
│   └── main.tsx              # 入口
├── public/
│   └── data/
│       └── world-110m.json   # 世界地图数据
├── vercel.json               # Vercel 部署配置
├── netlify.toml              # Netlify 部署配置
└── package.json
```

## 数据格式

导出的 JSON 文件格式：

```json
[
  {
    "id": "1",
    "name": "张三",
    "city": "Beijing",
    "timezone": "Asia/Shanghai",
    "workHours": {
      "start": "09:00",
      "end": "18:00"
    },
    "team": "Engineering"
  }
]
```

## 预置数据

- **73个全球主要城市**：覆盖中国、日本、韩国、东南亚、印度、中东、欧洲、北美、南美、大洋洲
- **15位示例同事**：分布在北京、纽约、伦敦、东京、首尔、旧金山、西雅图、新加坡、悉尼、孟买、柏林等城市

## 常见问题

### Q: 数据会丢失吗？
A: 数据存储在浏览器 localStorage 中，刷新页面不会丢失。但如果清除浏览器缓存或网站数据，数据会被删除。建议定期导出备份。

### Q: 换电脑/浏览器后数据还在吗？
A: 不在。数据存储在当前浏览器中，换设备后需要导入之前导出的 JSON 文件。

### Q: 支持哪些浏览器？
A: 支持所有现代浏览器（Chrome、Firefox、Safari、Edge）。不支持 IE。

### Q: 可以团队共享数据吗？
A: 当前版本不支持。每个人看到的是自己添加的同事数据。如果需要共享，可以导出 JSON 文件发给团队成员导入。

## License

MIT

---

Made with ❤️ by [Kyrie Guo](https://github.com/your-username)
