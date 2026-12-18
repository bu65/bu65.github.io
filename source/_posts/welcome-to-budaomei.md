---
title: ✨ 欢迎来到不倒莓的赛博樱花花园：Hexo + Butterfly 炫酷魔改全记录
date: 2026-12-18 16:40:00
updated: 2026-12-18 16:40:00
tags:
  - Hexo
  - Butterfly
  - 博客美化
  - GitHub Actions
categories:
  - 折腾笔记
cover: /img/cover-aurora.jpg
top_img: /img/hero-banner.jpg
mathjax: true
description: 全新升级的不倒莓个人博客上线啦！集成极光背景、毛玻璃卡片、首页动态波浪、昼夜落樱星空特效与 GitHub Actions 全自动部署。
---

{% note success flat %}
🍓 **焕新上线！** 现在的博客已经全面升级为 **Hexo 8 + Butterfly 5.7** 炫酷魔改版，并由 GitHub Actions 自动构建发布到 `https://blog.wmlove.eu.org/`！
{% endnote %}

## 🌈 这一版有多花哨？

1. **全息极光视觉**：流动极光背景 + 半透明毛玻璃卡片 + 3D 微倾霓虹悬浮动效。
2. **首页动态波浪**：首屏极光樱花大图底部叠加双层视差动态海浪，丝滑过渡到文章区。
3. **昼夜双主题特效**：
   - ☀️ **日间模式**：满屏樱花飘落 + 鼠标彩虹星尘拖尾 + 点击烟花与随机浮字！
   - 🌙 **夜间模式**：点击右下角切换深色模式，自动变身深空极光 + 闪烁繁星 + 霓虹流星雨！
   - ✨ 左下角随时可以一键暂停或开启粒子特效。
4. **全功能武装**：本地搜索、文章字数与阅读时长统计、Mac 风格代码框、PJAX 无刷新切页、图片灯箱、MathJax 公式与 Mermaid 流程图全支持！

## 💻 Mac 风格代码高亮演示

```bash
# 本地新建文章并实时预览
npx hexo new "我的第一篇炫酷文章"
npm run server

# 推送到 GitHub，GitHub Actions 自动构建上线
git add .
git commit -m "feat: publish new post"
git push
```

## 📐 MathJax 公式 & Mermaid 流程图支持

行内与块级数学公式开箱即用，比如欧拉恒等式：

$$
e^{i\pi} + 1 = 0
$$

自动化发布流水线一目了然：

{% mermaid %}
flowchart LR
    A["✍️ 编写 Markdown"] --> B["📤 Push 到 master"]
    B --> C["⚙️ GitHub Actions 构建"]
    C --> D["🚀 部署到 GitHub Pages"]
    D --> E["🌐 blog.wmlove.eu.org 生效"]
{% endmermaid %}

{% tabs demo-tabs %}
<!-- tab 🍓 写作技巧 -->
直接在 GitHub 网页端进入 `source/_posts/` 新建 `.md` 文件，加上 `cover: /img/cover-cyber-night.jpg` 即可自动配上精美封面！
<!-- endtab -->

<!-- tab 🎨 个性定制 -->
想继续调整配色、头像或公告？只需编辑根目录的 `_config.butterfly.yml` 或 `source/css/custom.css`！
<!-- endtab -->
{% endtabs %}
