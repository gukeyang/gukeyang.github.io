---
title: 热门建站搭配调研：9 种风格，带截图、演示和官网
date: 2026-12-19 14:55:00
updated: 2026-12-19 14:55:00
categories: 建站
tags: [建站, Hexo, Hugo, Astro, 博客]
cover: /img/cover/site-styles.jpg
top_img: /img/cover/site-styles.jpg
description: 搭完自己的博客后，我把现在比较火的建站搭配调研了一遍：Hexo 的 Butterfly、安知鱼、Fluid、NexT，Hugo 的 PaperMod、Stack，Astro 的 AstroPaper，还有 VitePress 和 Halo。每种都附截图、演示页和官网链接，最后按人群给选型建议。
keywords: 建站,博客,Hexo,Butterfly,安知鱼,Hugo,PaperMod,Astro,VitePress,Halo
comments: true
toc: true
toc_number: false
copyright: true
copyright_author: Su
copyright_author_href: https://github.com/gukeyang
aside: true
sticky: 90
swiper_index: 2
top_group_index: 2
main_color: '#425AEF'
ai: 热门建站搭配调研：9 种风格逐个介绍，附官方预览截图、演示页和官网链接，最后按人群给选型建议，并说明我为什么选 Hexo 加安知鱼。
---

上一篇写了我自己搭博客的全流程：Hexo + 安知鱼。搭之前我其实纠结过选什么，搭完之后干脆把现在比较火的搭配都调研了一遍，记成这篇。

先说清一个概念：**建站搭配 = 框架 + 主题**。框架负责把 Markdown 文章生成网页（或者提供后台），主题负责长什么样。同一框架换主题，风格能差很远；不同框架，写文章和部署的方式也不一样。

下面 9 种，按风格从花哨到极简排。Star 数是我 2026-12-19 在 GitHub 上查的，截图是各主题官方仓库的预览图（安知鱼那张是我自己博客的截图）。

## 一览表

| 搭配 | 风格 | 需要服务器 | 上手难度 | 适合谁 |
| --- | --- | --- | --- | --- |
| Hexo + Butterfly | 功能全、卡片 | 不需要 | 低 | 中文新手、爱折腾 |
| Hexo + 安知鱼 | 现代、组件多 | 不需要 | 低 | 想要相册/说说/音乐馆 |
| Hexo + Fluid | Material、清爽 | 不需要 | 低 | 长文阅读 |
| Hexo + NexT | 极简经典 | 不需要 | 低 | 学术/技术文档 |
| Hugo + PaperMod | 极简、极速 | 不需要 | 中 | 只想写字、文章多 |
| Hugo + Stack | 卡片、现代 | 不需要 | 中 | 喜欢卡片流 |
| Astro + AstroPaper | 现代极简 | 不需要 | 中 | 懂前端、追新 |
| VitePress | 文档风 | 不需要 | 中 | 知识库/项目文档 |
| Halo | 动态 CMS、带后台 | 需要 | 中 | 不想碰代码、要后台 |

## 1. Hexo + Butterfly：功能最全的六边形战士

![Butterfly 官方预览](/img/site-styles/butterfly.jpg)

Butterfly 是目前中文圈最火的 Hexo 主题，GitHub 约 8.4k Star。暗色模式、搜索、目录、相册、说说、各种评论系统（包括 giscus），你能想到的博客功能它基本都有，中文教程全网到处都是，踩坑了搜得到答案。

缺点也明显：配置项多到吓人，第一次打开配置文件容易懵；功能全意味着页面也重一些。

- 演示/官网：[butterfly.js.org](https://butterfly.js.org)
- 仓库：[github.com/jerryc127/hexo-theme-butterfly](https://github.com/jerryc127/hexo-theme-butterfly)

**适合**：第一次搭博客、想要功能全、愿意花时间调配置的人。

## 2. Hexo + 安知鱼：我现在用的

![安知鱼：我自己的博客首页](/img/site-styles/anzhiyu.jpg)

安知鱼是 Butterfly 的增强分支，GitHub 约 2.6k Star。技能墙横幅、分类卡、相册、即刻说说、音乐馆、追番、朋友圈、中控台……组件特别多，首页能做得很「产品化」。我这个博客就是它，配置一项一项过完的记录在[上一篇](/2026/12/19/hexo-anzhiyu-full-guide/)。

缺点：默认配置里有主题作者的打赏二维码、城市、建站年份这些，必须自己清掉；有些功能（朋友圈聚合、追番同步）要额外后端，光开开关没用。

- 演示：[gukeyang.github.io](https://gukeyang.github.io)（就是本站）
- 官方文档：[docs.anheyu.com](https://docs.anheyu.com)
- 仓库：[github.com/anzhiyu-c/hexo-theme-anzhiyu](https://github.com/anzhiyu-c/hexo-theme-anzhiyu)

**适合**：想要首页好看、功能组件多、能接受慢慢调配置的人。

## 3. Hexo + Fluid：Material 风，清爽耐看

![Fluid 官方预览](/img/site-styles/fluid.jpg)

Fluid 是 Material Design 风格，GitHub 约 8.2k Star，和 Butterfly 不相上下。大图头图 + 卡片文章流，配色干净，阅读体验好，配置比 Butterfly 简单不少。很多技术博主在用。

缺点：花哨功能少一些，想要说说、相册这类组件得自己想办法。

- 演示/官网：[hexo.fluid-dev.com](https://hexo.fluid-dev.com/)
- 仓库：[github.com/fluid-dev/hexo-theme-fluid](https://github.com/fluid-dev/hexo-theme-fluid)

**适合**：以长文为主、喜欢清爽 Material 风的人。

## 4. Hexo + NexT：极简经典老牌

![NexT 官方预览：四种布局](/img/site-styles/next.jpg)

NexT 是 Hexo 生态最长寿的主题之一，现在的维护仓库约 2.8k Star（老仓库累计更多）。黑白极简，四种布局（Muse、Mist、Pisces、Gemini）可选，公式和 SEO 支持成熟，审美保守但稳重。

缺点：长得有点「老派」，想要视觉冲击力它给不了。

- 演示/官网：[theme-next.js.org](https://theme-next.js.org)
- 仓库：[github.com/next-theme/hexo-theme-next](https://github.com/next-theme/hexo-theme-next)

**适合**：学术型、技术文档型博客，或者就喜欢黑白极简的人。

## 5. Hugo + PaperMod：极简极速，文章再多也不怕

![PaperMod 官方预览](/img/site-styles/papermod.jpg)

Hugo 是 Go 写的静态生成器，构建快得离谱，几千篇文章也是秒级。PaperMod 是 Hugo 最火的主题，GitHub 约 14.1k Star，极简到只剩文字和列表，打开飞快。

缺点：Hugo 的模板语法比较晦涩，想深度改主题要学 Go Template；中文主题生态不如 Hexo 花哨。

- 演示：[adityatelange.github.io/hugo-PaperMod](https://adityatelange.github.io/hugo-PaperMod/)
- 仓库：[github.com/adityatelange/hugo-PaperMod](https://github.com/adityatelange/hugo-PaperMod)
- Hugo 官网：[gohugo.io](https://gohugo.io)

**适合**：只想好好写字、文章量大、讨厌花里胡哨的人。

## 6. Hugo + Stack：卡片流，Hugo 里的颜值派

![Stack 官方预览](/img/site-styles/stack.jpg)

Stack 是卡片式 Hugo 主题，GitHub 约 6.5k Star，作者是中文开发者。侧边栏 + 卡片文章流，暗色模式、搜索、相册灯箱都有，是 Hugo 里最接近 Hexo 那种设计感的主题。有官方 starter 模板，带 GitHub Actions 自动部署，照着克隆就能跑。

缺点：需要 Hugo extended 版；新版配置拆成多个文件，跟着旧教程容易对不上。

- 演示：[demo.stack.jimmycai.com](https://demo.stack.jimmycai.com/)
- 官方文档：[stack.jimmycai.com](https://stack.jimmycai.com/)
- 仓库：[github.com/CaiJimmy/hugo-theme-stack](https://github.com/CaiJimmy/hugo-theme-stack)

**适合**：想要 Hugo 的速度，又放不下卡片颜值的人。

## 7. Astro + AstroPaper：现代前端的新宠

![AstroPaper 官方预览](/img/site-styles/astropaper.jpg)

Astro 是这两年增长最快的静态框架，AstroPaper 是它最火的博客主题，GitHub 约 5.3k Star。极简排版、SEO 友好、带 Pagefind 静态搜索、明暗模式，设计感是这几款里最「现代」的。定制是代码级的，懂前端的人改起来很爽。

缺点：博客的基础能力（标签、分页这些）很多要靠主题或自己搭；中文教程比 Hexo/Hugo 少。

- 演示：[astro-paper.pages.dev](https://astro-paper.pages.dev/)
- 仓库：[github.com/satnaing/astro-paper](https://github.com/satnaing/astro-paper)
- Astro 官网：[astro.build](https://astro.build)

**适合**：懂一点前端、追求现代设计和性能、愿意追新的人。

## 8. VitePress：文档风，知识库神器

![VitePress 官方图](/img/site-styles/vitepress.jpg)

VitePress 是 Vue 团队做的，GitHub 约 18.6k Star，本职是文档站：侧边栏、本地搜索、多语言、暗色模式开箱即用，Vue、Vite 官方文档都是它。拿来做博客也行，但分页、标签、归档要自己实现。

缺点：它天生是文档，不是博客；想要博客味得自己补很多东西。

- 官网/演示：[vitepress.dev](https://vitepress.dev)
- 仓库：[github.com/vuejs/vitepress](https://github.com/vuejs/vitepress)

**适合**：做项目文档、学习笔记知识库的人。纯博客不首选。

## 9. Halo：动态 CMS，有后台不用碰代码

![Halo 后台截图](/img/site-styles/halo.jpg)

前面 8 种都是静态站：写 Markdown、推 GitHub、自动生成网页。Halo 不一样，它是国产的动态博客/CMS，GitHub 约 40.7k Star，有完整的网页后台，写文章、换主题、装插件都在浏览器里点，和 WordPress 一个路子，但更轻、更现代。我是 Java 后端，Halo 也是 Java 写的，看着亲切。

缺点：**需要一台服务器**（或云主机）长期运行，要花钱也要自己维护；静态站那种「推上去就不管了」的省心它没有。

- 官网：[halo.run](https://www.halo.run)
- 仓库：[github.com/halo-dev/halo](https://github.com/halo-dev/halo)

**适合**：不想碰代码和命令行、想要后台、愿意出服务器钱的人。WordPress 也是这个路子，生态更大但更重。

## 怎么选：一句话版

- **零基础、中文教程多** → Hexo + Butterfly
- **首页要好看、组件要多** → Hexo + 安知鱼
- **清爽长文** → Hexo + Fluid
- **黑白极简、学术风** → Hexo + NexT
- **极速、文章多、只写字** → Hugo + PaperMod
- **速度 + 卡片颜值** → Hugo + Stack
- **懂前端、追现代设计** → Astro + AstroPaper
- **做文档/知识库** → VitePress
- **要后台、不碰代码** → Halo（或 WordPress）

## 我为什么选 Hexo + 安知鱼

三个原因：一是没服务器也不想花钱，静态站 + GitHub Pages 免费；二是中文教程多，配置一项一项能对着官方文档过；三是安知鱼的组件（技能墙、相册、说说、音乐馆）正好是我想要的首页样子。

代价也写在上一篇了：默认配置要清、有些功能要后端、顶部图之类的坑要自己修。没有完美的搭配，只有合不合适的。先看演示页，哪个让你心动，就选哪个——主题决定博客长什么样，框架只是背后的引擎。
