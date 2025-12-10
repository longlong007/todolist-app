# 🚀 快速部署指南

## 最简单的部署方式（3 步）

### 方法一：Netlify 拖拽部署（最快，推荐）

1. **构建项目**
   ```bash
   npm run build
   ```

2. **访问 Netlify**
   - 打开 https://app.netlify.com
   - 登录（可用 GitHub 账号）

3. **部署**
   - 将 `dist` 文件夹拖拽到 Netlify 页面
   - 立即获得一个 URL，例如：`https://your-app.netlify.app`

✅ **完成！** 用户现在可以通过这个 URL 访问你的应用。

---

### 方法二：GitHub Pages（适合已有 GitHub 仓库）

1. **安装部署工具**
   ```bash
   npm install --save-dev gh-pages
   ```

2. **添加部署脚本**
   编辑 `package.json`，添加：
   ```json
   {
     "scripts": {
       "deploy": "npm run build && gh-pages -d dist"
     }
   }
   ```

3. **部署**
   ```bash
   npm run deploy
   ```

4. **配置 GitHub Pages**
   - 进入仓库 Settings → Pages
   - Source 选择 `gh-pages` 分支
   - 访问：`https://<username>.github.io/<repo-name>`

---

### 方法三：Vercel（一键部署）

1. **安装 Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **部署**
   ```bash
   npm run build
   vercel --prod
   ```

   或访问 https://vercel.com 连接 GitHub 仓库自动部署。

---

## 📦 本地测试构建结果

在部署前，先测试构建结果：

```bash
# 1. 构建
npm run build

# 2. 预览
npm run preview
```

访问 http://localhost:4173 查看效果。

---

## 🌐 部署到自己的服务器

1. **构建项目**
   ```bash
   npm run build
   ```

2. **上传文件**
   - 将 `dist` 目录下的所有文件上传到服务器
   - 确保服务器支持 SPA（单页应用路由）

3. **配置服务器**
   
   **Nginx 示例：**
   ```nginx
   server {
       listen 80;
       server_name your-domain.com;
       root /var/www/todolist/dist;
       index index.html;

       location / {
           try_files $uri $uri/ /index.html;
       }
   }
   ```

---

## 📱 让用户更方便使用

### 添加 PWA 支持（可选）

用户可以"安装"应用到手机主屏幕或桌面：

1. **安装插件**
   ```bash
   npm install --save-dev vite-plugin-pwa
   ```

2. **更新 vite.config.js**
   ```javascript
   import { VitePWA } from 'vite-plugin-pwa'
   
   plugins: [
     vue(),
     VitePWA({
       registerType: 'autoUpdate',
       manifest: {
         name: 'TodoList 待办事项',
         short_name: 'TodoList',
         icons: [/* 添加图标 */]
       }
     })
   ]
   ```

---

## ✅ 部署检查清单

- [ ] `npm run build` 成功执行
- [ ] `npm run preview` 测试正常
- [ ] 所有功能正常工作
- [ ] 移动端显示正常
- [ ] 数据保存功能正常

---

## 🎯 推荐方案

**最快最简单**：Netlify 拖拽部署  
**适合开发者**：GitHub Pages + gh-pages  
**企业使用**：自己的服务器 + CDN

---

**需要帮助？** 查看 `DEPLOYMENT.md` 获取详细说明。

