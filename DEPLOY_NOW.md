# 🚀 立即部署指南

## 当前状态
✅ 项目已构建完成（`dist` 目录已准备好）  
❌ 尚未配置 Git 仓库

## 方案一：GitHub Pages 部署（需要 Git）

### 步骤 1：初始化 Git 仓库

```bash
# 在 todolist-app 目录下
git init
git add .
git commit -m "Initial commit: TodoList app"
```

### 步骤 2：创建 GitHub 仓库并连接

1. 访问 https://github.com/new
2. 创建新仓库（例如：`todolist-app`）
3. **不要**初始化 README、.gitignore 或 license
4. 复制仓库 URL（例如：`https://github.com/yourusername/todolist-app.git`）

### 步骤 3：连接远程仓库

```bash
git branch -M main
git remote add origin https://github.com/yourusername/todolist-app.git
git push -u origin main
```

### 步骤 4：部署到 GitHub Pages

```bash
npm run deploy
```

### 步骤 5：启用 GitHub Pages

1. 进入 GitHub 仓库页面
2. 点击 **Settings** → **Pages**
3. Source 选择 **`gh-pages`** 分支
4. 点击 **Save**
5. 等待几分钟，访问：`https://yourusername.github.io/todolist-app`

---

## 方案二：Netlify 拖拽部署（最简单，无需 Git）

### 步骤 1：确保已构建

```bash
npm run build
```

### 步骤 2：访问 Netlify

1. 打开 https://app.netlify.com
2. 登录（可用 GitHub 账号）

### 步骤 3：拖拽部署

1. 将 `todolist-app/dist` 文件夹**拖拽**到 Netlify 页面
2. 立即获得一个 URL，例如：`https://random-name-123.netlify.app`
3. 可以自定义域名（在 Site settings → Domain management）

✅ **完成！** 无需 Git，无需配置，立即可用。

---

## 方案三：Vercel 部署（需要 Git）

如果你已经设置了 Git 仓库：

```bash
npm install -g vercel
vercel --prod
```

或访问 https://vercel.com 连接 GitHub 仓库自动部署。

---

## 推荐方案对比

| 方案 | 难度 | 速度 | 需要 Git | 推荐度 |
|------|------|------|----------|--------|
| **Netlify 拖拽** | ⭐ 最简单 | ⚡ 最快 | ❌ 不需要 | ⭐⭐⭐⭐⭐ |
| GitHub Pages | ⭐⭐ 中等 | ⚡ 快 | ✅ 需要 | ⭐⭐⭐⭐ |
| Vercel | ⭐⭐ 中等 | ⚡ 快 | ✅ 需要 | ⭐⭐⭐⭐ |

---

## 快速命令参考

```bash
# 构建项目
npm run build

# 预览构建结果
npm run preview

# 部署到 GitHub Pages（需要先配置 Git）
npm run deploy

# 部署到 Netlify（拖拽 dist 文件夹）
# 无需命令，直接拖拽

# 部署到 Vercel
npm run deploy:vercel
```

---

## 当前可用的操作

由于当前目录不是 Git 仓库，你可以：

1. **立即使用 Netlify**（推荐）：
   - 运行 `npm run build`（已完成）
   - 拖拽 `dist` 文件夹到 Netlify
   - 完成！

2. **设置 Git 后使用 GitHub Pages**：
   - 按照上面的"方案一"步骤操作
   - 然后运行 `npm run deploy`

3. **使用其他静态托管服务**：
   - 将 `dist` 目录内容上传到任何 Web 服务器
   - 配置服务器支持 SPA（单页应用）

---

**建议**：如果只是想快速发布给用户使用，**Netlify 拖拽部署**是最快最简单的方式！

