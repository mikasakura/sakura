# Aurora · Sakura

苹果风个人博客（静态站点），作者 **Sakura**。  
- 站点域名：**https://sakurayan.xyz**  
- GitHub：[mikasakura](https://github.com/mikasakura)

## 本地预览

```powershell
python -m http.server 8765
# 打开 http://127.0.0.1:8765/
```

## 上传 GitHub（最简单）

1. 在 GitHub 新建仓库（例如 `blog` 或 `sakurayan`），**先不要**勾选 Initialize README
2. 把本目录**全部文件**拖进网页上传，或本地执行：

```powershell
git init
git add .
git commit -m "Aurora blog by Sakura"
git branch -M main
git remote add origin https://github.com/mikasakura/YOUR_REPO_NAME.git
git push -u origin main
```

## 部署上线（二选一）

### 方式 A：Cloudflare Pages（推荐，和你的域名同一家）

1. Cloudflare Dashboard → **Workers & Pages** → **Create** → **Pages**
2. **Connect Git** → 选刚才的仓库  
   - Build command：留空  
   - Output directory：`/`
3. **Custom domains** → Add domain → `sakurayan.xyz`
4. 按提示在阿里云把域名 **NS 改到 Cloudflare**（若尚未改）
5. SSL/TLS 模式：**Full (strict)**

### 方式 B：GitHub Pages

1. 仓库 **Settings → Pages**
2. Source：`Deploy from a branch` → `main` → `/ (root)`
3. Custom domain 填 `sakurayan.xyz`（仓库根目录已有 `CNAME` 文件）
4. 勾选 **Enforce HTTPS**
5. 在 DNS 处加 CNAME：`www` / `@` → `YOUR_USERNAME.github.io`  
   （或直接用 Cloudflare 接管 DNS 后按 Pages 提示配）

## 已配置好的域名

以下文件已全部写成 `https://sakurayan.xyz`，**不用再改**：

- `CNAME`（GitHub Pages 自定义域名）
- `sitemap.xml`
- `feed.xml`（RSS）
- `robots.txt`

## 目录结构

```
CNAME               # GitHub Pages 域名
index.html          # 首页（背景 Hero）
blog.html           # 文章列表
about.html          # 关于 Sakura
posts/*.html        # 7 篇文章
assets/hero-bg.jpg  # 背景图
css/style.css
js/main.js
feed.xml            # RSS
sitemap.xml
robots.txt
README.md
.gitignore
```

## 自定义

- 作者：Sakura
- GitHub：`https://github.com/mikasakura`
- 主色：`css/style.css` → `--accent`
- 背景图：`assets/hero-bg.jpg`
