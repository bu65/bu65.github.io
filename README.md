# 不倒莓 (Hexo + Butterfly)

基于 [Hexo](https://hexo.io/) 与 [Butterfly](https://butterfly.js.org/) 主题的个人博客，通过 GitHub Actions 自动构建并部署至 GitHub Pages（<https://blog.wmlove.eu.org/>）。

## 日常写作与自动发布

- **网页端直接发布**：在 `source/_posts/` 目录下新建 `.md` 文件并提交到 `master` 分支，GitHub Actions 会自动触发构建并更新网站。
- **本地写作预览**：
  ```bash
  npm install
  npx hexo new "文章标题"
  npm run server
  ```
  推送到 `master` 分支后同样会自动构建部署。

## 主要配置文件

- `_config.yml`：Hexo 站点配置（标题、作者、URL、语言等）
- `_config.butterfly.yml`：Butterfly 主题配置（导航栏、侧边栏、外观等）
- `.github/workflows/pages.yml`：GitHub Actions 自动构建与部署工作流
