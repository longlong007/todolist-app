# TodoList 待办事项应用

一个轻量级、流畅、美观的待办事项应用，使用 Vue 3 + Vite + Tailwind CSS 构建。

## 功能特性

- ✅ 任务的创建、读取、更新、删除（CRUD）
- ✅ 重要性等级（A-D）和紧急性等级（1-9）
- ✅ 按重要性和紧急性排序功能
- ✅ 本地存储（localStorage）持久化数据
- ✅ 响应式设计，支持桌面和移动设备
- ✅ 美观的用户界面和流畅的交互动画
- ✅ 键盘快捷键支持（Enter 添加，Esc 取消）
- ✅ 双击编辑任务
- ✅ 任务完成状态切换

## 技术栈

- **框架:** Vue 3 (Composition API)
- **构建工具:** Vite
- **样式:** Tailwind CSS
- **存储:** localStorage API

## 快速开始

### 安装依赖

```bash
npm install
```

### 开发模式

```bash
npm run dev
```

应用将在 http://localhost:3000 启动

### 构建生产版本

```bash
npm run build
```

### 预览生产版本

```bash
npm run preview
```

## 📦 部署给用户使用

### 最简单的方式：Netlify 拖拽部署（推荐）

1. **构建项目**
   ```bash
   npm run build
   ```

2. **访问 Netlify**
   - 打开 https://app.netlify.com
   - 登录（可用 GitHub 账号）

3. **部署**
   - 将 `dist` 文件夹拖拽到 Netlify 页面
   - 立即获得一个可分享的 URL，例如：`https://your-app.netlify.app`

✅ **完成！** 用户现在可以通过这个 URL 访问你的应用。

### 其他部署方式

- **GitHub Pages**: 查看 `QUICK_START.md` 获取详细步骤
- **Vercel**: 运行 `npm run deploy:vercel`
- **详细部署指南**: 查看 `DEPLOYMENT.md`

### 本地测试构建结果

```bash
npm run build
npm run preview
```

访问 http://localhost:4173 查看效果

## 项目结构

```
todolist-app/
├── index.html              # 入口HTML文件
├── package.json            # 项目依赖配置
├── vite.config.js          # Vite构建配置
├── tailwind.config.js      # Tailwind CSS配置
├── postcss.config.js       # PostCSS配置
├── src/
│   ├── main.js            # 应用入口文件
│   ├── App.vue            # 根组件
│   ├── components/        # Vue组件目录
│   │   ├── TodoList.vue   # 任务列表组件
│   │   ├── TodoItem.vue   # 单个任务项组件
│   │   └── TodoForm.vue   # 任务表单组件
│   ├── composables/       # 组合式函数
│   │   └── useTodos.js    # 任务管理逻辑
│   ├── utils/             # 工具函数
│   │   └── storage.js     # 本地存储工具
│   └── styles/
│       └── main.css       # 全局样式
└── public/                # 静态资源
```

## 使用说明

1. **添加任务:** 在输入框中输入任务内容，点击"添加"按钮或按 Enter 键
2. **标记完成:** 点击任务前的复选框
3. **编辑任务:** 双击任务文本进行编辑，按 Enter 保存，按 Esc 取消
4. **删除任务:** 点击任务右侧的"删除"按钮（移动端始终显示，桌面端悬停显示）

## 浏览器支持

- Chrome/Edge（Chromium内核）
- Firefox
- Safari
- 移动端浏览器

## 许可证

MIT

