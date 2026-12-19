---
title: 热门建站搭配调研：44 种风格，带截图、演示和官网
date: 2026-12-19 14:55:00
updated: 2026-12-19 15:20:00
categories: 建站
tags: [建站, Hexo, Hugo, Astro, 博客]
cover: /img/cover/site-styles-landscape.webp
top_img: /img/cover/site-styles-landscape.webp
description: 搭完自己的博客后，我把现在比较火的建站搭配尽量全地调研了一遍，共 44 种：Hexo 十几个主题、Hugo、Astro、Jekyll、WordPress、Typecho、Ghost、Halo、NotionNext、Docusaurus、MkDocs、Quartz、Zola、Valaxy、Nextra 等。每种都附截图、演示页和官网链接，最后按人群给选型建议。
keywords: 建站,博客,Hexo,Butterfly,安知鱼,Stellar,Redefine,Hugo,Astro,WordPress,Typecho,Ghost,NotionNext,Docusaurus,Quartz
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
ai: 热门建站搭配调研：44 种风格逐个介绍，涵盖 Hexo 主题群、动态 CMS、NotionNext 和各静态框架，附官方预览截图、演示页和官网链接，最后按人群给选型建议，并说明我为什么选 Hexo 加安知鱼。
---

上一篇写了我自己搭博客的全流程：Hexo + 安知鱼。搭之前我其实纠结过选什么，搭完之后干脆把现在比较火的搭配都调研了一遍，记成这篇。

先说清一个概念：**建站搭配 = 框架 + 主题**。框架负责把 Markdown 文章生成网页（或者提供后台），主题负责长什么样。同一框架换主题，风格能差很远；不同框架，写文章和部署的方式也不一样。

下面一共 44 种，尽量把比较火的都收进来，并按**国内精选 / 国外精选**分组、组内按 GitHub 热度排。先看下面的一览表和精选推荐，再往下翻每个的截图、适合做什么、优缺点、演示和官网。图片已限宽居中，点开可看大图。Star 数是我 2026-12-19 在 GitHub 上实查的，截图是各主题官方仓库/官网的预览图，少数官方图失效的用了演示站截图（安知鱼那张是我自己博客的截图）。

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
| Hexo + Stellar | 知识库/专栏 | 不需要 | 中 | 博客+笔记+文档一站 |
| Hexo + Redefine | 简洁现代 | 不需要 | 低 | 现代简洁、功能不弱 |
| Hexo + Icarus | 三栏组件 | 不需要 | 中 | 爱拼侧边栏组件 |
| Hexo + Matery | Material 卡片 | 不需要 | 低 | 杂志卡片（已停更慎选） |
| Hexo + Volantis | 高度可定制 | 不需要 | 高 | 排版折腾、内容门户 |
| Hexo + Keep | 简单轻快 | 不需要 | 低 | 专注写作 |
| Hexo + Yun | 可爱二次元 | 不需要 | 低 | 可爱风 |
| Hexo + ShokaX | 二次元功能全 | 不需要 | 中 | 大图二次元 |
| Hexo + Sakura | 樱花少女 | 不需要 | 中 | 粉色少女风 |
| Hexo + Yilia | 简洁老牌 | 不需要 | 低 | 怀旧（已停更） |
| WordPress | 全球霸主、全能 | 需要 | 低 | 商城/会员/零代码 |
| WordPress + Argon | 中文清爽 | 需要 | 低 | WP 想要博客风 |
| Typecho | 极致轻量 | 需要 | 低 | 便宜 PHP 主机 |
| Ghost | 现代出版/订阅 | 需要 | 中 | Newsletter/付费专栏 |
| NotionNext | Notion 写博客 | 不需要 | 低 | 重度 Notion 用户 |
| Jekyll + Chirpy | 技术写作 | 不需要 | 中 | GitHub Pages 原生 |
| Docusaurus | React 文档 | 不需要 | 中 | 开源项目文档 |
| MkDocs Material | Python 文档 | 不需要 | 低 | Python 文档/知识库 |
| Quartz | 数字花园 | 不需要 | 中 | Obsidian 公开笔记 |
| Zola | 单文件极速 | 不需要 | 中 | 讨厌依赖地狱 |
| Astro + Fuwari | 清新卡片 | 不需要 | 低 | Astro 二次元清新 |
| Astro + Pure | 简洁克制 | 不需要 | 中 | Astro 简洁风 |
| Hugo + Blowfish | 个人站全能 | 不需要 | 中 | 主页+博客+作品集 |
| Hugo + Even | 中文极简 | 不需要 | 中 | Hugo 中文极简 |
| Valaxy | Vue 静态博客 | 不需要 | 中 | Vue 开发者尝鲜 |
| Nextra | Next.js 文档 | 不需要 | 中 | React 开发者 |
| Memos | 碎片时间线/说说 | 需要 | 低 | 碎片记录、博客搭档 |
| Shiro | 纸与雪极简 | 需要后端 | 高 | 懂前端、极致排版 |
| Ruyu Blog | Java 全栈 | 需要 | 高 | Java 练全栈+博客 |
| Halo + Dream | 二次元大图 | 需要 | 中 | Halo 二次元风 |
| Astro + Starlight | 官方文档风 | 不需要 | 中 | Astro 文档站 |
| Hugo + LoveIt | 功能堆满 | 不需要 | 中 | Hugo 全功能 |
| Hugo + Terminal | 复古终端 | 不需要 | 低 | 极客技术博客 |
| Hugo + Congo | Tailwind 现代 | 不需要 | 中 | 现代个人站 |
| Hugo + Mainroad | 杂志新闻 | 不需要 | 中 | 门户排版（停更慎选） |

## 精选推荐：先看这几套

| 场景 | 国内首选 | 国外首选 |
| --- | --- | --- |
| 新手第一个博客 | Hexo + Butterfly / 安知鱼 | Hugo + PaperMod |
| 只写字、极简 | Hexo + Keep / Redefine | Astro + AstroPaper |
| 要后台、不碰代码 | Halo（主题选 Dream/Earth） | WordPress / Ghost |
| 文档/知识库 | Hexo + Stellar | VitePress / Starlight / Docusaurus |
| 碎片说说 | Memos（配博客用） | — |
| 二次元颜值 | Yun / ShokaX / Fuwari | — |
| 极客终端风 | — | Hugo + Terminal |
| Java 练全栈 | Ruyu Blog / Halo | — |
| Notion 写作 | NotionNext | — |
| 订阅/付费专栏 | — | Ghost |


## 国内精选：按热度排

中文教程多、国内社区活跃的优先。Star 数为 2026-12-19 GitHub 实查（框架类看框架本体、主题类看主题仓库，量级只作热度参考）。

## 1. Memos：碎片想法的时间线

![Memos 官方预览](/img/site-styles/memos.jpg)

> **适合做**：碎片记录/说说/微博客 ｜ **优点**：时间线记录快、自托管、Docker 一键起 ｜ **缺点**：**需要服务器**（或能长期跑的机器）；没有传统博客的分类、归档、SEO 文章页体系，拿它当主博客写长文不顺手；公开部署要自己管备份和升级。

Memos（约 65.2k Star）是开源自托管的碎片笔记/说说系统：打开就能记一句想法、贴张图，按时间线排布，支持 Markdown、标签、公开/私有、多用户。它严格说不是传统博客，更像自己掌控的微博 + 即刻 + 备忘录，常和博客搭配：长文放博客，碎片放 Memos，再把 Memos 嵌回博客说说页。Docker 一条命令就能起，数据在自己手里。



- 官网/演示：[usememos.com](https://usememos.com)
- 仓库：[github.com/usememos/memos](https://github.com/usememos/memos)

## 2. Halo：动态 CMS，有后台不用碰代码

![Halo 后台截图](/img/site-styles/halo.jpg)

> **适合做**：有后台的动态博客/CMS ｜ **优点**：国产、后台完整、Java 技术栈、主题插件市场 ｜ **缺点**：**需要一台服务器**（或云主机）长期运行，要花钱也要自己维护；静态站那种「推上去就不管了」的省心它没有。

很多搭配是静态站：写 Markdown、推 GitHub、自动生成网页。Halo 不一样，它是国产的动态博客/CMS，GitHub 约 40.7k Star，有完整的网页后台，写文章、换主题、装插件都在浏览器里点，和 WordPress 一个路子，但更轻、更现代。我是 Java 后端，Halo 也是 Java 写的，看着亲切。



- 官网：[halo.run](https://www.halo.run)
- 仓库：[github.com/halo-dev/halo](https://github.com/halo-dev/halo)

## 3. Typecho：极致轻量的国产博客

![Typecho 官方截图](/img/site-styles/typecho.jpg)

> **适合做**：轻量后台博客 ｜ **优点**：极致轻量、低配主机飞快、中文社区 ｜ **缺点**：生态比 WordPress 小很多，插件和主题选择有限；更新节奏慢。

Typecho（约 12.5k Star）是国产轻量博客程序：7 张数据表、代码不足 400KB，原生 Markdown，后台简洁，低配主机也跑得飞快，中文社区主题不少（Handsome、Joe 等）。PHP 环境几乎所有主机都支持。



- 官网：[typecho.org](https://typecho.org)
- 仓库：[github.com/typecho/typecho](https://github.com/typecho/typecho)

## 4. NotionNext：在 Notion 里写，自动变博客

![NotionNext 作者站](/img/site-styles/notionnext.jpg)

> **适合做**：Notion 写博客 ｜ **优点**：Notion 里写自动发布、多主题、免服务器 ｜ **缺点**：命脉在 Notion 和 Vercel 上，Notion 改 API、图片链接过期都可能出问题；自定义深度不如自己写代码的静态站；国内访问 Vercel 速度看运气。

NotionNext（约 12.0k Star）用 Next.js + Notion API：文章写在 Notion 里，部署到 Vercel 就变成博客，不用服务器、不用 Git，支持多主题切换（Next/Medium/Hexo 等风格），评论可接 giscus 等。中文教程非常多。



- 演示：[preview.tangly1024.com](https://preview.tangly1024.com/)
- 文档：[notionnext.tangly1024.com](https://notionnext.tangly1024.com)
- 仓库：[github.com/tangly1024/NotionNext](https://github.com/tangly1024/NotionNext)

## 5. Hexo + Butterfly：功能最全的六边形战士

![Butterfly 官方预览](/img/site-styles/butterfly.jpg)

> **适合做**：中文个人博客、功能型博客 ｜ **优点**：功能最全、中文教程最多、评论/搜索/相册齐全 ｜ **缺点**：也明显：配置项多到吓人，第一次打开配置文件容易懵；功能全意味着页面也重一些。

Butterfly 是目前中文圈最火的 Hexo 主题，GitHub 约 8.4k Star。暗色模式、搜索、目录、相册、说说、各种评论系统（包括 giscus），你能想到的博客功能它基本都有，中文教程全网到处都是，踩坑了搜得到答案。



- 演示/官网：[butterfly.js.org](https://butterfly.js.org)
- 仓库：[github.com/jerryc127/hexo-theme-butterfly](https://github.com/jerryc127/hexo-theme-butterfly)

## 6. Hexo + Yilia：简洁优雅的老前辈

![Yilia 仓库预览](/img/site-styles/yilia.jpg)

> **适合做**：怀旧简洁博客 ｜ **优点**：老牌高星、左栏头像经典布局 ｜ **缺点**：基本停更（最后推送 2024 年），功能停留在老时代，新手不建议新装。

Yilia（约 8.3k Star）是 Hexo 早期最火的主题之一，左栏头像 + 右栏文章流，简洁优雅，很多老博客还在用。Star 数说明它当年的地位。



- 仓库：[github.com/litten/hexo-theme-yilia](https://github.com/litten/hexo-theme-yilia)

## 7. Hexo + Fluid：Material 风，清爽耐看

![Fluid 官方预览](/img/site-styles/fluid.jpg)

> **适合做**：清爽长文博客 ｜ **优点**：Material 设计耐看、配置相对简单、阅读体验好 ｜ **缺点**：花哨功能少一些，想要说说、相册这类组件得自己想办法。

Fluid 是 Material Design 风格，GitHub 约 8.2k Star，和 Butterfly 不相上下。大图头图 + 卡片文章流，配色干净，阅读体验好，配置比 Butterfly 简单不少。很多技术博主在用。



- 演示/官网：[hexo.fluid-dev.com](https://hexo.fluid-dev.com/)
- 仓库：[github.com/fluid-dev/hexo-theme-fluid](https://github.com/fluid-dev/hexo-theme-fluid)

## 8. Hexo + Icarus：三栏布局，组件拼装

![Icarus 官方预览](/img/site-styles/icarus.jpg)

> **适合做**：三栏信息流博客 ｜ **优点**：组件可拼装、搜索评论支持全 ｜ **缺点**：三栏在窄屏上显得挤；默认长相偏「工具感」，颜值要自己调。

Icarus（约 6.6k Star）是 Hexo 老牌高星主题，Bulma CSS 驱动，三栏布局，左右侧边栏的组件（目录、标签云、最新文章、社交链接等）可以自由拼装、调位置，搜索和评论系统支持很全，英文文档质量很高。



- 演示：[ppoffice.github.io/hexo-theme-icarus](https://ppoffice.github.io/hexo-theme-icarus/)
- 仓库：[github.com/ppoffice/hexo-theme-icarus](https://github.com/ppoffice/hexo-theme-icarus)

## 9. Hugo + Stack：卡片流，Hugo 里的颜值派

![Stack 官方预览](/img/site-styles/stack.jpg)

> **适合做**：卡片流博客 ｜ **优点**：Hugo 速度 + 卡片颜值、中文作者、有 starter ｜ **缺点**：需要 Hugo extended 版；新版配置拆成多个文件，跟着旧教程容易对不上。

Stack 是卡片式 Hugo 主题，GitHub 约 6.5k Star，作者是中文开发者。侧边栏 + 卡片文章流，暗色模式、搜索、相册灯箱都有，是 Hugo 里最接近 Hexo 那种设计感的主题。有官方 starter 模板，带 GitHub Actions 自动部署，照着克隆就能跑。



- 演示：[demo.stack.jimmycai.com](https://demo.stack.jimmycai.com/)
- 官方文档：[stack.jimmycai.com](https://stack.jimmycai.com/)
- 仓库：[github.com/CaiJimmy/hugo-theme-stack](https://github.com/CaiJimmy/hugo-theme-stack)

## 10. WordPress + Argon：中文圈好看的 WP 主题

![Argon 官方预览](/img/site-styles/argon.jpg)

> **适合做**：清爽中文 WP 博客 ｜ **优点**：轻盈简洁、说说友链明暗模式 ｜ **缺点**：还是 WordPress 的底子，服务器和维护成本都在。

Argon（约 5.6k Star）是中文开发者做的 WordPress 主题，轻盈简洁，带说说、友链、明暗模式、代码高亮等博客向功能，是「用 WordPress 但想要 Hexo 那种清爽感」的常见选择。



- 演示：[archive-blog.s23.moe](https://archive-blog.s23.moe)
- 仓库：[github.com/solstice23/argon-theme](https://github.com/solstice23/argon-theme)

## 11. Hexo + Matery：Material 卡片杂志风

![Matery 演示站截图](/img/site-styles/matery.jpg)

> **适合做**：Material 卡片杂志博客 ｜ **优点**：封面卡片排布好看、曾经的入门首选 ｜ **缺点**：**维护基本停了**（仓库最后推送在 2024 年中），新版 Hexo 上可能要自己修兼容问题；选它要有心理准备。

Matery（约 5.4k Star）是 Material Design 卡片网格布局，文章以封面卡片排布，像杂志首页，带搜索、公式、字数统计和多种评论。曾经是很多人的入门首选。



- 演示：[blinkfox.github.io](https://blinkfox.github.io/)
- 仓库：[github.com/blinkfox/hexo-theme-matery](https://github.com/blinkfox/hexo-theme-matery)

## 12. Astro + Fuwari：二次元清新卡片

![Fuwari 官方预览](/img/site-styles/fuwari.jpg)

> **适合做**：清新二次元卡片博客 ｜ **优点**：颜值高、配置简单、中文维护 ｜ **缺点**：模板式项目，深度定制要改 Astro 组件代码。

Fuwari（约 5.2k Star）是 Astro 博客模板里的颜值担当：清新卡片、横幅图、明暗模式、搜索、归档，二次元氛围但不俗气，中文作者维护，配置简单。



- 演示：[fuwari.vercel.app](https://fuwari.vercel.app)
- 仓库：[github.com/saicaca/fuwari](https://github.com/saicaca/fuwari)

## 13. Shiro：纸与雪的极简个人站

![Shiro 官方预览](/img/site-styles/shiro.jpg)

> **适合做**：极致排版个人站 ｜ **优点**：纸与雪极简、动画细节标杆、个人品牌感强 ｜ **缺点**：它不是开箱主题，而是要自己部署前后端（后端 Mix Space + 数据库），配置和二次开发门槛高；功能跟着作者个人需求走，文档和教程不如 Hexo 生态多；不适合零基础。

Shiro（约 4.2k Star）是 Innei 的极简个人网站：Next.js 前端 + Mix Space 后端，排版像纸、留白克制，文章、笔记、说说、项目、友链都有，动画和细节打磨是中文个人站里的标杆，很多人照着它学设计。



- 演示：[innei.in](https://innei.in)
- 仓库：[github.com/Innei/Shiro](https://github.com/Innei/Shiro)

## 14. Hugo + LoveIt：功能堆满的 Hugo 主题

![LoveIt 官方预览](/img/site-styles/loveit.jpg)

> **适合做**：全功能 Hugo 博客 ｜ **优点**：功能最密、多语言多评论、中文文档 ｜ **缺点**：功能多配置也多，第一次调要花时间；原版更新节奏不如 FixIt，选之前对比一下两个仓库的活跃度。

LoveIt（约 3.9k Star）是 Hugo 里功能最密的主题之一：多语言、多种评论系统、公式、Mermaid、ECharts、音乐播放器、打字机副标题……中文作者维护，文档齐全，FixIt 是它的活跃续作分支。



- 演示/文档：[hugoloveit.com](https://hugoloveit.com)
- 仓库：[github.com/dillonzq/LoveIt](https://github.com/dillonzq/LoveIt)

## 15. Hexo + NexT：极简经典老牌

![NexT 官方预览：四种布局](/img/site-styles/next.jpg)

> **适合做**：学术/技术文档型博客 ｜ **优点**：极简稳重、公式 SEO 成熟、四种布局 ｜ **缺点**：长得有点「老派」，想要视觉冲击力它给不了。

NexT 是 Hexo 生态最长寿的主题之一，现在的维护仓库约 2.8k Star（老仓库累计更多）。黑白极简，四种布局（Muse、Mist、Pisces、Gemini）可选，公式和 SEO 支持成熟，审美保守但稳重。



- 演示/官网：[theme-next.js.org](https://theme-next.js.org)
- 仓库：[github.com/next-theme/hexo-theme-next](https://github.com/next-theme/hexo-theme-next)

## 16. Hexo + 安知鱼：我现在用的

![安知鱼：我自己的博客首页](/img/site-styles/anzhiyu.jpg)

> **适合做**：产品化首页、组件型博客 ｜ **优点**：技能墙/分类卡/说说/音乐馆组件多，首页好看 ｜ **缺点**：默认配置里有主题作者的打赏二维码、城市、建站年份这些，必须自己清掉；有些功能（朋友圈聚合、追番同步）要额外后端，光开开关没用。

安知鱼是 Butterfly 的增强分支，GitHub 约 2.6k Star。技能墙横幅、分类卡、相册、即刻说说、音乐馆、追番、朋友圈、中控台……组件特别多，首页能做得很「产品化」。我这个博客就是它，配置一项一项过完的记录在[上一篇](/2026/12/19/hexo-anzhiyu-full-guide/)。



- 演示：[gukeyang.github.io](https://gukeyang.github.io)（就是本站）
- 官方文档：[docs.anheyu.com](https://docs.anheyu.com)
- 仓库：[github.com/anzhiyu-c/hexo-theme-anzhiyu](https://github.com/anzhiyu-c/hexo-theme-anzhiyu)

## 17. Hexo + Volantis：高度可定制，标签插件强

![Volantis 官方预览](/img/site-styles/volantis.jpg)

> **适合做**：内容门户/杂志站 ｜ **优点**：标签插件强、多布局、高度可定制 ｜ **缺点**：可定制意味着配置复杂，文档量大，新手上手慢。

Volantis（约 2.2k Star）主打多布局 + 强标签插件系统：文章里能插各种排版组件（选项卡、时间线、图库、按钮等），侧边栏组件也能自由组合，适合把博客做成内容门户。Stellar 的作者 xaoxuu 以前也参与过这一脉。



- 演示/官网：[volantis.js.org](https://volantis.js.org)
- 仓库：[github.com/volantis-x/hexo-theme-volantis](https://github.com/volantis-x/hexo-theme-volantis)

## 18. Hexo + Stellar：博客 + 知识库 + 专栏，一站搞定

![Stellar 官方预览](/img/site-styles/stellar.jpg)

> **适合做**：博客+知识库+专栏一站 ｜ **优点**：四套内容系统、标签组件强、设计高级 ｜ **缺点**：功能体系庞大，配置概念多，新手容易被 Wiki/专栏/笔记本绕晕；只想写几篇文章的话有点杀鸡用牛刀。

Stellar（约 2.1k Star）是 xaoxuu 做的综合型主题：普通博客、Wiki 知识库、专栏、笔记本四套内容系统共用一套导航和搜索，内置大量标签组件（时间线、站点卡片、图库等）。设计理念是「在纷繁中建立秩序」，留白多、信息密度低，看着很高级。



- 演示/文档：[xaoxuu.com/wiki/stellar](https://xaoxuu.com/wiki/stellar/)
- 仓库：[github.com/xaoxuu/hexo-theme-stellar](https://github.com/xaoxuu/hexo-theme-stellar)

## 19. Hugo + Even：中文极简老牌

![Even 官方预览](/img/site-styles/even.jpg)

> **适合做**：中文极简 Hugo 博客 ｜ **优点**：黑白排版、目录公式评论齐全 ｜ **缺点**：维护节奏慢，长相偏老派。

Even（约 2.1k Star）是中文 Hugo 主题里的老牌极简派：黑白排版、目录、公式、评论接入，曾经很多中文 Hugo 博客用它。



- 演示：[hugo-theme-even.netlify.app](https://hugo-theme-even.netlify.app)
- 仓库：[github.com/olOwOlo/hugo-theme-even](https://github.com/olOwOlo/hugo-theme-even)

## 20. Hexo + Redefine：简洁现代，近两年很火

![Redefine 官方预览](/img/site-styles/redefine.jpg)

> **适合做**：现代简洁博客 ｜ **优点**：简洁快速、功能不弱、文档全 ｜ **缺点**：生态和教程量还比不上 Butterfly；有些高级玩法要看英文文档。

Redefine（约 2.0k Star）源自 Keep 主题的早期版本再打磨：简洁、快速、纯粹，但功能不弱——笔记模块、说说、友链页、公式、Mermaid、明暗模式、本地搜索都有，文档写得很全，npm 安装更新方便。



- 演示：[redefine.ohevan.com](https://redefine.ohevan.com)
- 文档：[redefine-docs.ohevan.com](https://redefine-docs.ohevan.com/)
- 仓库：[github.com/EvanNotFound/hexo-theme-redefine](https://github.com/EvanNotFound/hexo-theme-redefine)

## 21. Hexo + Yun：可爱二次元风

![Yun 官方预览](/img/site-styles/yun.jpg)

> **适合做**：可爱二次元博客 ｜ **优点**：圆润活泼、动画多、氛围拉满 ｜ **缺点**：风格太鲜明，不喜欢可爱风的人会觉得幼稚；更新节奏看作者心情。

Yun（约 1.5k Star）作者云游君，自称「对可爱自以为是」：圆润的卡片、活泼的配色和动画，二次元氛围拉满，功能上搜索、评论、明暗模式齐全。作者还做了 Valaxy（本篇也有收录）。



- 演示：[yun.yunyoujun.cn](https://yun.yunyoujun.cn)
- 仓库：[github.com/YunYouJun/hexo-theme-yun](https://github.com/YunYouJun/hexo-theme-yun)

## 22. Hexo + Keep：简单轻快，专注写作

![Keep 演示站截图](/img/site-styles/keep.jpg)

> **适合做**：专注写作的极简博客 ｜ **优点**：简单轻快、排版干净、刚需齐全 ｜ **缺点**：功能克制，想要相册、说说这类组件没有。

Keep（约 1.4k Star）口号是「简单、轻快，让你更专注于写作」：没有花哨组件，排版干净，明暗模式、搜索、目录这些刚需都有，Redefine 就是从它演化出来的。



- 演示：[xpoet.cn](https://xpoet.cn)
- 文档：[keep-docs.xpoet.cn](https://keep-docs.xpoet.cn/)
- 仓库：[github.com/XPoet/hexo-theme-keep](https://github.com/XPoet/hexo-theme-keep)

## 23. Astro + Pure：简洁克制的 Astro 主题

![Astro Pure 官方预览](/img/site-styles/astropure.jpg)

> **适合做**：简洁克制 Astro 博客 ｜ **优点**：排版干净、功能适中、文档友好 ｜ **缺点**：Star 和社区还小，遇到问题主要靠看文档和源码。

Astro Theme Pure（约 1.1k Star）走简洁克制路线：排版干净、功能适中（搜索、目录、评论接入），中文作者，文档友好。



- 演示/文档：[astro-pure.js.org](https://astro-pure.js.org)
- 仓库：[github.com/cworld1/astro-theme-pure](https://github.com/cworld1/astro-theme-pure)

## 24. Valaxy：Vue 写的静态博客框架

![Valaxy 官网截图](/img/site-styles/valaxy.jpg)

> **适合做**：Vue 静态博客尝鲜 ｜ **优点**：Vue3+Vite 热更新快、为表达而生 ｜ **缺点**：年轻，生态和教程还在长，稳定性不如 Hexo/Hugo。

Valaxy（约 1.1k Star）是云游君（Yun 主题作者）做的 Vue 3 + Vite 静态博客框架，口号「为表达而生」，热更新快，主题和插件都是 Vue 生态的玩法，还紧跟 AI 工具链。



- 官网/演示：[valaxy.site](https://valaxy.site)
- 仓库：[github.com/YunYouJun/valaxy](https://github.com/YunYouJun/valaxy)

## 25. Hexo + Sakura：樱花少女风

![Sakura 仓库预览](/img/site-styles/sakura.jpg)

> **适合做**：樱花少女风博客 ｜ **优点**：粉色樱花经典款、魔改版多 ｜ **缺点**：原版维护不活跃，版本碎片化，找教程要认准版本。

Sakura（约 0.7k Star）是经典的樱花/少女风主题：粉色调、飘落花瓣、大图横幅，在二次元博客圈流传很广，各种魔改版也多。



- 仓库：[github.com/honjun/hexo-theme-sakura](https://github.com/honjun/hexo-theme-sakura)

## 26. Hexo + ShokaX：二次元 + 功能全

![ShokaX 文档站截图](/img/site-styles/shokax.jpg)

> **适合做**：二次元大图博客 ｜ **优点**：大图头图、音乐/追番/说说齐全 ｜ **缺点**：Star 和社区规模小，遇到问题搜答案难；配置项多。

Shoka 是曾经很火的二次元风 Hexo 主题（原作者已停更），ShokaX（约 0.5k Star）是社区续命版：大图头图、音乐播放器、追番、说说、Pjax 无刷新，视觉冲击力强。



- 文档/演示：[docs.shokax.kaitaku.xyz](https://docs.shokax.kaitaku.xyz/)
- 仓库：[github.com/theme-shoka-x/hexo-theme-shokax](https://github.com/theme-shoka-x/hexo-theme-shokax)

## 27. Ruyu Blog：Spring Boot + Vue 全栈博客

![Ruyu Blog 前台首页](/img/site-styles/ruyu.jpg)

> **适合做**：Java 全栈练手+博客 ｜ **优点**：SpringBoot+Vue 全栈、后台完整、可学源码 ｜ **缺点**：**需要服务器且组件多**（MySQL/Redis/RabbitMQ 都要跑），部署和维护成本是这篇里最高的之一；Star 和社区小，遇到问题主要靠自己看源码；只想写博客的话明显过重。

Ruyu Blog（约 0.4k Star）是国产全栈博客系统：Spring Boot 3 + Vue 3 + TypeScript + MySQL + Redis + RabbitMQ + Spring Security，前台博客 + 后台管理分离，文章、评论、相册、说说、友链、权限、第三方登录都有。对 Java 后端来说，它的价值一半是博客，一半是能看源码学全栈项目结构。



- 仓库：[github.com/kuailemao/ruyu-blog](https://github.com/kuailemao/ruyu-blog)

## 28. Halo + Dream：二次元风 Halo 主题

![Halo Dream 主题截图](/img/site-styles/halo-dream.jpg)

> **适合做**：二次元风 Halo 博客 ｜ **优点**：大图卡片、说说相册组件、Halo 生态 ｜ **缺点**：Dream 原版面向旧版 Halo，新版 Halo 2.x 要认准适配版本，装错会报错；维护活跃度一般，装之前先看最近更新和 Halo 版本兼容说明；Halo 本身仍需要服务器。

Dream（约 0.25k Star）是 Halo 的二次元风格主题：大图、卡片、说说、相册等博客组件齐全，在 Halo 1.x 时代很流行，2.0 有社区续版。选 Halo 又想要二次元颜值，它是常被提到的一个。



- 仓库：[github.com/nineya/halo-theme-dream](https://github.com/nineya/halo-theme-dream)
- Halo 官网：[halo.run](https://www.halo.run)

## 国外精选：按热度排

国际生态大、英文文档为主的优先。同样按 Star 热度排，文档站和博客站混在一起，选的时候先看「适合做」那一行。

## 29. Docusaurus：React 文档站天花板

![Docusaurus 官网](/img/site-styles/docusaurus.jpg)

> **适合做**：开源项目文档中心 ｜ **优点**：版本/多语言/MDX 全家桶、Meta 维护 ｜ **缺点**：重，Node 依赖一大堆；纯博客用它有点大炮打蚊子。

Docusaurus（约 66.9k Star）是 Meta 做的 React 文档框架：版本管理、多语言、搜索、MDX（Markdown 里写 React 组件）全家桶，很多开源项目文档都用它。也能做博客，但博客是附赠功能。



- 官网/演示：[docusaurus.io](https://docusaurus.io)
- 仓库：[github.com/facebook/docusaurus](https://github.com/facebook/docusaurus)

## 30. Ghost：现代出版平台，会员订阅内置

![Ghost 官网](/img/site-styles/ghost.jpg)

> **适合做**：Newsletter/付费专栏/出版 ｜ **优点**：编辑器一流、会员订阅内置、设计强 ｜ **缺点**：自建要 Node 服务器，部署比 PHP 麻烦；中文生态弱；官方托管 Ghost(Pro) 要付费。

Ghost（约 56.1k Star）是 Node.js 写的现代出版平台，编辑器体验一流，原生支持会员、邮件订阅、付费内容，默认主题 Source 设计感很强。很多独立作者和媒体用它做 Newsletter + 博客。



- 官网：[ghost.org](https://ghost.org)
- 仓库：[github.com/TryGhost/Ghost](https://github.com/TryGhost/Ghost)

## 31. Jekyll + Chirpy：GitHub Pages 原生，技术写作风

![Chirpy 官方预览](/img/site-styles/chirpy.jpg)

> **适合做**：技术长文博客 ｜ **优点**：GitHub Pages 原生、排版专业、功能全 ｜ **缺点**：Ruby 环境本地安装劝退不少人；构建速度慢，文章多了明显。

Jekyll 是静态博客的鼻祖（约 51.8k Star，Ruby 写的），GitHub Pages 原生支持，推上去自动构建。Chirpy（约 10.4k Star）是它最火的技术博客主题：目录、搜索、公式、代码高亮、PWA 全有，排版专业。



- 演示：[chirpy.cotes.page](https://chirpy.cotes.page)
- 仓库：[github.com/cotes2020/jekyll-theme-chirpy](https://github.com/cotes2020/jekyll-theme-chirpy)
- Jekyll 官网：[jekyllrb.com](https://jekyllrb.com)

## 32. MkDocs + Material：Python 圈的文档神器

![MkDocs Material 官方截图](/img/site-styles/mkdocs.jpg)

> **适合做**：Python 文档/知识库 ｜ **优点**：配置几行 YAML、搜索强、Material 设计 ｜ **缺点**：博客功能要靠插件补；定制上限不如 React 系。

MkDocs Material（约 27.7k Star）是 Python 生态最火的文档主题：Material 设计、即时搜索、代码复制、明暗模式，配置简单到几行 YAML，FastAPI 等一堆项目文档在用。



- 演示/文档：[squidfunk.github.io/mkdocs-material](https://squidfunk.github.io/mkdocs-material/)
- 仓库：[github.com/squidfunk/mkdocs-material](https://github.com/squidfunk/mkdocs-material)

## 33. WordPress：全球建站霸主，什么都能做

![WordPress 官网](/img/site-styles/wordpress.jpg)

> **适合做**：博客/商城/企业站/会员站 ｜ **优点**：全球生态最大、零代码、插件主题无数 ｜ **缺点**：重。插件装多了慢、容易冲突，安全漏洞和垃圾评论要长期维护；免费托管版 WordPress.com 功能受限，自建要服务器。

WordPress 是全球用得最多的建站系统（占全部网站四成左右，GitHub 镜像约 21.6k Star）：主题和插件生态大到离谱，博客、商城、论坛、企业站都能拼出来，教程全网都是，后台可视化编辑，零代码也能玩。



- 官网：[wordpress.org](https://wordpress.org)
- 主题库：[wordpress.org/themes](https://wordpress.org/themes/)
- 仓库镜像：[github.com/WordPress/WordPress](https://github.com/WordPress/WordPress)

## 34. VitePress：文档风，知识库神器

![VitePress 官方图](/img/site-styles/vitepress.jpg)

> **适合做**：项目文档/知识库 ｜ **优点**：Vue 官方、侧边栏搜索开箱即用 ｜ **缺点**：它天生是文档，不是博客；想要博客味得自己补很多东西。

VitePress 是 Vue 团队做的，GitHub 约 18.6k Star，本职是文档站：侧边栏、本地搜索、多语言、暗色模式开箱即用，Vue、Vite 官方文档都是它。拿来做博客也行，但分页、标签、归档要自己实现。



- 官网/演示：[vitepress.dev](https://vitepress.dev)
- 仓库：[github.com/vuejs/vitepress](https://github.com/vuejs/vitepress)

## 35. Zola：单文件、极速、全内置

![Zola 官网截图](/img/site-styles/zola.jpg)

> **适合做**：单文件静态站 ｜ **优点**：一个二进制全内置、构建快、无依赖地狱 ｜ **缺点**：中文主题和教程少，模板语法要重新学。

Zola（约 17.7k Star）是 Rust 写的静态生成器：一个二进制文件搞定一切，Sass、语法高亮、搜索、图片处理全内置，不用装一堆依赖，构建快。主题生态在慢慢长。



- 官网：[getzola.org](https://www.getzola.org)
- 仓库：[github.com/getzola/zola](https://github.com/getzola/zola)

## 36. Hugo + PaperMod：极简极速，文章再多也不怕

![PaperMod 官方预览](/img/site-styles/papermod.jpg)

> **适合做**：极速纯文字博客 ｜ **优点**：构建极快、极简、文章再多也不卡 ｜ **缺点**：Hugo 的模板语法比较晦涩，想深度改主题要学 Go Template；中文主题生态不如 Hexo 花哨。

Hugo 是 Go 写的静态生成器，构建快得离谱，几千篇文章也是秒级。PaperMod 是 Hugo 最火的主题，GitHub 约 14.1k Star，极简到只剩文字和列表，打开飞快。



- 演示：[adityatelange.github.io/hugo-PaperMod](https://adityatelange.github.io/hugo-PaperMod/)
- 仓库：[github.com/adityatelange/hugo-PaperMod](https://github.com/adityatelange/hugo-PaperMod)
- Hugo 官网：[gohugo.io](https://gohugo.io)

## 37. Nextra：Next.js 文档/博客框架

![Nextra 官网截图](/img/site-styles/nextra.jpg)

> **适合做**：Next.js 文档/博客 ｜ **优点**：MDX、搜索多语言、Vercel 部署顺 ｜ **缺点**：博客主题不如文档主题成熟；绑 Next.js，学习成本在那。

Nextra（约 14.0k Star）基于 Next.js：MDX 写作、文档主题和博客主题各一套，搜索、多语言、明暗模式齐全，Vercel 生态部署顺滑，不少开源项目文档在用。



- 官网/演示：[nextra.site](https://nextra.site)
- 仓库：[github.com/shuding/nextra](https://github.com/shuding/nextra)

## 38. Quartz：Obsidian 笔记变数字花园

![Quartz 官网](/img/site-styles/quartz.jpg)

> **适合做**：Obsidian 数字花园 ｜ **优点**：双链图谱、悬浮预览、笔记公开神器 ｜ **缺点**：它更像「公开的笔记库」而不是传统博客，时间线、分类那套弱一些。

Quartz（约 13.7k Star）把 Markdown/Obsidian 笔记库变成网站：双链、关系图谱、全文搜索、悬浮预览，数字花园（Digital Garden）玩法就是它带火的。



- 官网/演示：[quartz.jzhao.xyz](https://quartz.jzhao.xyz)
- 仓库：[github.com/jackyzha0/quartz](https://github.com/jackyzha0/quartz)

## 39. Astro + Starlight：Astro 官方文档框架

![Starlight 官网图](/img/site-styles/starlight.jpg)

> **适合做**：Astro 文档站/教程站 ｜ **优点**：官方出品、搜索多语言、性能无障碍好 ｜ **缺点**：天生文档站，不是博客；分页、标签、归档、评论都要自己补；想要博客味不如 AstroPaper/Fuwari 直接。

Starlight（约 9.8k Star）是 Astro 官方出的文档框架：侧边栏、全文搜索、多语言、明暗模式、代码块增强开箱即用，性能和无障碍都做得好，和 VitePress、Docusaurus 是同类竞品。Astro 生态里做文档，它是默认答案。



- 官网/演示：[starlight.astro.build](https://starlight.astro.build)
- 仓库：[github.com/withastro/starlight](https://github.com/withastro/starlight)

## 40. Astro + AstroPaper：现代前端的新宠

![AstroPaper 官方预览](/img/site-styles/astropaper.jpg)

> **适合做**：现代极简博客 ｜ **优点**：设计现代、SEO 好、静态搜索、性能强 ｜ **缺点**：博客的基础能力（标签、分页这些）很多要靠主题或自己搭；中文教程比 Hexo/Hugo 少。

Astro 是这两年增长最快的静态框架，AstroPaper 是它最火的博客主题，GitHub 约 5.3k Star。极简排版、SEO 友好、带 Pagefind 静态搜索、明暗模式，设计感是这几款里最「现代」的。定制是代码级的，懂前端的人改起来很爽。



- 演示：[astro-paper.pages.dev](https://astro-paper.pages.dev/)
- 仓库：[github.com/satnaing/astro-paper](https://github.com/satnaing/astro-paper)
- Astro 官网：[astro.build](https://astro.build)

## 41. Hugo + Blowfish：功能丰富的个人站主题

![Blowfish 官方预览](/img/site-styles/blowfish.jpg)

> **适合做**：个人主页+博客+作品集 ｜ **优点**：功能全、Tailwind 定制自由、文档齐 ｜ **缺点**：功能多配置也多；中文教程少。

Blowfish（约 3.0k Star）是 Hugo 里功能很全的个人网站主题：多作者、图库、时间线、图表、公式，Tailwind 驱动，定制自由度高，文档齐全。



- 演示/文档：[blowfish.page](https://blowfish.page)
- 仓库：[github.com/nunocoracao/blowfish](https://github.com/nunocoracao/blowfish)

## 42. Hugo + Terminal：复古终端风

![Terminal 官方预览](/img/site-styles/terminal.jpg)

> **适合做**：极客终端风技术博客 ｜ **优点**：辨识度最高、等宽终端味、打开飞快 ｜ **缺点**：风格太强，写生活类、图文类内容会显得违和；功能克制，相册、说说这类组件没有。

Terminal（约 2.8k Star）把博客做成终端的样子：等宽字体、深色底、彩色点缀，极客味拉满，配置简单、打开飞快，是 Hugo 主题里辨识度最高的一款。



- 演示：[panr.github.io/hugo-theme-terminal](https://panr.github.io/hugo-theme-terminal/)
- 仓库：[github.com/panr/hugo-theme-terminal](https://github.com/panr/hugo-theme-terminal)

## 43. Hugo + Congo：Tailwind 现代个人站

![Congo 官方预览](/img/site-styles/congo.jpg)

> **适合做**：现代个人站/作品集 ｜ **优点**：Tailwind 现代设计、多首页布局 ｜ **缺点**：中文教程少；深度定制要懂 Tailwind 和 Hugo 模板。

Congo（约 1.7k Star）是 Tailwind CSS 驱动的 Hugo 主题：多种首页布局、暗色模式、多语言、Mermaid、图表，设计现代克制，个人主页 + 博客 + 作品集都能做，和 Blowfish 是同类。



- 演示/文档：[jpanther.github.io/congo](https://jpanther.github.io/congo/)
- 仓库：[github.com/jpanther/congo](https://github.com/jpanther/congo)

## 44. Hugo + Mainroad：杂志新闻风

![Mainroad 官方预览](/img/site-styles/mainroad.jpg)

> **适合做**：杂志新闻门户站 ｜ **优点**：信息密度高、新闻站排版 ｜ **缺点**：维护基本停滞（最后推送 2024 年），长相偏老派门户，新装要评估兼容风险。

Mainroad（约 1.0k Star）源自 WordPress 杂志主题 MH Magazine：顶栏、侧边栏、文章列表像新闻站，信息密度高，适合内容多、更新勤的站点。



- 演示：[mainroad-demo.netlify.app](https://mainroad-demo.netlify.app/)
- 仓库：[github.com/Vimux/Mainroad](https://github.com/Vimux/Mainroad)

## 怎么选：一句话版

- **零基础、中文教程多** → Hexo + Butterfly
- **首页要好看、组件要多** → Hexo + 安知鱼
- **清爽长文** → Hexo + Fluid
- **黑白极简、学术风** → Hexo + NexT
- **极速、文章多、只写字** → Hugo + PaperMod
- **速度 + 卡片颜值** → Hugo + Stack
- **懂前端、追现代设计** → Astro + AstroPaper
- **做文档/知识库** → VitePress / Starlight / Docusaurus
- **要后台、不碰代码** → Halo（或 WordPress）
- **博客 + 知识库一站** → Hexo + Stellar
- **现代简洁新主题** → Hexo + Redefine / Keep
- **二次元风** → Yun / ShokaX / Sakura / Fuwari / Halo + Dream
- **什么都能做、零代码** → WordPress（主题选 Argon 更清爽）
- **便宜主机 + 后台** → Typecho
- **做订阅/付费专栏** → Ghost
- **在 Notion 里写** → NotionNext
- **碎片说说、微记录** → Memos（和博客搭配）
- **极致排版个人站** → Shiro
- **Java 全栈练手** → Ruyu Blog
- **Hugo 全功能** → LoveIt；**极客风** → Terminal；**现代个人站** → Congo / Blowfish
- **项目文档** → Docusaurus / MkDocs Material / Nextra / Starlight
- **Obsidian 笔记公开** → Quartz
- **单文件极速** → Zola
- **Vue / React 开发者** → Valaxy / Nextra

## 我为什么选 Hexo + 安知鱼

三个原因：一是没服务器也不想花钱，静态站 + GitHub Pages 免费；二是中文教程多，配置一项一项能对着官方文档过；三是安知鱼的组件（技能墙、相册、说说、音乐馆）正好是我想要的首页样子。

代价也写在上一篇了：默认配置要清、有些功能要后端、顶部图之类的坑要自己修。没有完美的搭配，只有合不合适的。先看演示页，哪个让你心动，就选哪个——主题决定博客长什么样，框架只是背后的引擎。
