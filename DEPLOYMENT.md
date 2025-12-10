# TodoList 应用部署指南

本文档介绍如何将 TodoList 应用发布给用户使用。

## 📦 方式一：构建静态文件（推荐）

### 1. 构建生产版本

```bash
npm run build
```

构建完成后，会在 `dist/` 目录生成优化后的静态文件。

### 2. 本地预览构建结果

```bash
npm run preview
```

### 3. 部署选项

#### 选项 A：GitHub Pages（免费）

1. **准备仓库**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin <your-repo-url>
   git push -u origin main
   ```

2. **安装 gh-pages 工具**
   ```bash
   npm install --save-dev gh-pages
   ```

3. **添加部署脚本到 package.json**
   ```json
   {
     "scripts": {
       "deploy": "npm run build && gh-pages -d dist"
     }
   }
   ```

4. **部署**
   ```bash
   npm run deploy
   ```

5. **配置 GitHub Pages**
   - 进入仓库 Settings → Pages
   - Source 选择 `gh-pages` 分支
   - 访问地址：`https://<username>.github.io/<repo-name>`

#### 选项 B：Netlify（免费，推荐）

1. **方式一：拖拽部署**
   - 访问 https://app.netlify.com
   - 登录后，直接将 `dist` 文件夹拖拽到部署区域
   - 自动获得一个 URL

2. **方式二：Git 集成**
   - 将代码推送到 GitHub/GitLab/Bitbucket
   - 在 Netlify 中连接仓库
   - 构建命令：`npm run build`
   - 发布目录：`dist`
   - 自动部署，每次推送都会更新

3. **方式三：Netlify CLI**
   ```bash
   npm install -g netlify-cli
   netlify login
   netlify deploy --prod --dir=dist
   ```

#### 选项 C：Vercel（免费）

1. **安装 Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **部署**
   ```bash
   vercel --prod
   ```

3. **或使用 Web 界面**
   - 访问 https://vercel.com
   - 导入 GitHub 仓库
   - 自动检测 Vite 项目并部署

#### 选项 D：Cloudflare Pages（免费）

1. **连接 Git 仓库**
   - 访问 https://pages.cloudflare.com
   - 连接 GitHub/GitLab 仓库

2. **配置构建**
   - 构建命令：`npm run build`
   - 构建输出目录：`dist`
   - 框架预设：Vite

#### 选项 E：传统 Web 服务器

1. **上传文件**
   - 将 `dist` 目录下的所有文件上传到服务器
   - 支持 Apache、Nginx、IIS 等

2. **配置服务器**
   - 确保服务器支持 SPA（单页应用）
   - 所有路由都指向 `index.html`

   **Nginx 配置示例：**
   ```nginx
   server {
       listen 80;
       server_name your-domain.com;
       root /path/to/dist;
       index index.html;

       location / {
           try_files $uri $uri/ /index.html;
       }
   }
   ```

   **Apache 配置示例（.htaccess）：**
   ```apache
   <IfModule mod_rewrite.c>
     RewriteEngine On
     RewriteBase /
     RewriteRule ^index\.html$ - [L]
     RewriteCond %{REQUEST_FILENAME} !-f
     RewriteCond %{REQUEST_FILENAME} !-d
     RewriteRule . /index.html [L]
   </IfModule>
   ```

## 🖥️ 方式二：打包为桌面应用（可选）

### 使用 Electron

1. **安装 Electron**
   ```bash
   npm install --save-dev electron electron-builder
   ```

2. **创建 Electron 主进程文件** `electron/main.js`
   ```javascript
   const { app, BrowserWindow } = require('electron')
   const path = require('path')

   function createWindow() {
     const win = new BrowserWindow({
       width: 800,
       height: 600,
       webPreferences: {
         nodeIntegration: false,
         contextIsolation: true
       }
     })

     if (process.env.NODE_ENV === 'development') {
       win.loadURL('http://localhost:3000')
     } else {
       win.loadFile(path.join(__dirname, '../dist/index.html'))
     }
   }

   app.whenReady().then(createWindow)
   ```

3. **更新 package.json**
   ```json
   {
     "main": "electron/main.js",
     "scripts": {
       "electron:dev": "electron .",
       "electron:build": "npm run build && electron-builder"
     }
   }
   ```

## 📱 方式三：PWA（渐进式 Web 应用）

### 添加 PWA 支持

1. **安装 PWA 插件**
   ```bash
   npm install --save-dev vite-plugin-pwa
   ```

2. **更新 vite.config.js**
   ```javascript
   import { VitePWA } from 'vite-plugin-pwa'

   export default defineConfig({
     plugins: [
       vue(),
       VitePWA({
         registerType: 'autoUpdate',
         manifest: {
           name: 'TodoList 待办事项',
           short_name: 'TodoList',
           description: '轻量级待办事项应用',
           theme_color: '#6366f1',
           icons: [
             {
               src: 'pwa-192x192.png',
               sizes: '192x192',
               type: 'image/png'
             },
             {
               src: 'pwa-512x512.png',
               sizes: '512x512',
               type: 'image/png'
             }
           ]
         }
       })
     ]
   })
   ```

3. **用户可以安装到主屏幕**
   - 移动端：浏览器菜单 → "添加到主屏幕"
   - 桌面端：地址栏显示安装图标

## 🚀 快速部署脚本

创建 `deploy.sh`（Linux/Mac）或 `deploy.ps1`（Windows）：

### deploy.sh
```bash
#!/bin/bash
echo "构建生产版本..."
npm run build

echo "构建完成！dist 目录已准备好部署。"
echo "你可以："
echo "1. 将 dist 目录上传到 Web 服务器"
echo "2. 使用 npm run deploy 部署到 GitHub Pages"
echo "3. 拖拽 dist 目录到 Netlify"
```

### deploy.ps1
```powershell
Write-Host "构建生产版本..." -ForegroundColor Green
npm run build

Write-Host "`n构建完成！dist 目录已准备好部署。" -ForegroundColor Green
Write-Host "你可以：" -ForegroundColor Yellow
Write-Host "1. 将 dist 目录上传到 Web 服务器"
Write-Host "2. 使用 npm run deploy 部署到 GitHub Pages"
Write-Host "3. 拖拽 dist 目录到 Netlify"
```

## 📋 部署检查清单

- [ ] 运行 `npm run build` 成功
- [ ] 运行 `npm run preview` 测试构建结果
- [ ] 检查所有功能正常工作
- [ ] 测试 localStorage 数据持久化
- [ ] 测试响应式设计（移动端/桌面端）
- [ ] 检查浏览器兼容性
- [ ] 配置正确的 base 路径（如需要）
- [ ] 设置正确的域名和 HTTPS（如需要）

## 🔗 推荐的免费托管服务对比

| 服务 | 优点 | 缺点 | 推荐度 |
|------|------|------|--------|
| **Netlify** | 自动部署、CDN、HTTPS、简单 | 免费版有构建时间限制 | ⭐⭐⭐⭐⭐ |
| **Vercel** | 快速、自动部署、CDN | 主要面向 Next.js | ⭐⭐⭐⭐ |
| **GitHub Pages** | 免费、稳定、集成 Git | 需要手动部署 | ⭐⭐⭐⭐ |
| **Cloudflare Pages** | 全球 CDN、快速 | 相对较新 | ⭐⭐⭐⭐ |

## 💡 使用建议

1. **开发环境**：使用 `npm run dev` 进行开发
2. **生产部署**：使用 `npm run build` 构建后部署 `dist` 目录
3. **推荐方案**：Netlify 或 Vercel（最简单快速）
4. **企业使用**：可以部署到自己的服务器或 CDN

## 📞 用户使用说明

部署完成后，用户只需要：
1. 访问你提供的 URL
2. 开始使用，数据会自动保存在浏览器本地
3. 支持添加到主屏幕（PWA）或安装为桌面应用

---

**注意**：由于使用 localStorage，数据存储在用户浏览器本地，不会同步到云端。如需数据同步功能，需要添加后端服务。

