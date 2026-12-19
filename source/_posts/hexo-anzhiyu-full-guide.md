---
title: Hexo + 安知鱼主题全流程：从安装到上线
date: 2026-12-19 14:37:00
updated: 2026-12-19 18:40:00
categories: Hexo
tags: [Hexo, 安知鱼, 博客]
cover: /img/cover/hexo-anzhiyu-landscape.webp
top_img: /img/cover/hexo-anzhiyu-landscape.webp
description: 我把博客推倒重来了一遍：Hexo 框架 + 安知鱼主题，本地安装、一步步配置、GitHub Pages 部署、Twikoo 评论，还有一路上踩的坑，全记在这篇里。
keywords: Hexo,安知鱼,博客,GitHub Pages,Twikoo
comments: true
toc: true
toc_number: false
copyright: true
copyright_author: Su
copyright_author_href: https://github.com/gukeyang
aside: true
sticky: 100
swiper_index: 1
top_group_index: 1
main_color: '#425AEF'
ai: Su 的博客搭建全记录：先装 Hexo 再装安知鱼主题，配置一步步过，GitHub Pages 自动部署，Twikoo 做评论，默认配置和顶部图白底等坑都写清楚了。
---

这是我博客的第一篇文章。之前博客里塞了一堆示例文章，分类标签都不是我想要的，我干脆全删了，自己从这篇开始发。

正好这个博客就是今天搭的：**Hexo + 安知鱼主题，部署在 GitHub Pages 上，一分钱没花**。中间推倒重来过一次，配置一项一项过了一遍，坑也踩了不少。这篇把全流程记下来，以后换电脑、重装，或者有人问我怎么搭的，看这一篇就够了。

## 先说清两个概念

刚开始我也搞混过：

- **Hexo** 是博客框架，负责把 Markdown 文章生成静态网页。先装它。
- **安知鱼** 是 Hexo 的一个主题，负责长什么样、有什么功能。后装它。

还有个叫「安和鱼」的，是带后台管理的那种，需要服务器。我没服务器也不想花钱，所以选安知鱼这种静态主题，文章就是一个个 Markdown 文件，推到 GitHub 就自动上线。换电脑也不怕，仓库克隆下来就能继续写。

## 第一步：本地安装

先装好 Node.js 和 Git，然后：

```bash
# 初始化 Hexo 站点
npx hexo-cli init su-blog
cd su-blog
npm install

# 安装安知鱼主题和它需要的渲染器
npm i hexo-theme-anzhiyu hexo-renderer-pug hexo-renderer-stylus
```

两个渲染器 `hexo-renderer-pug` 和 `hexo-renderer-stylus` 不能少，官方文档里写了，漏了页面直接报错。

然后改 `_config.yml`，把主题切过来，顺手把站点信息填上：

```yaml
title: Su的小站
subtitle: '经常笑一笑，生活没烦恼'
author: Su
language: zh-CN
timezone: 'Asia/Shanghai'
url: https://gukeyang.github.io
theme: anzhiyu
```

主题自己的配置不要直接改 `node_modules` 里的，把主题默认配置复制一份到站点根目录，命名为 `_config.anzhiyu.yml`，以后所有主题配置都改这个文件。升级主题的时候自己的配置不会丢。

本地预览：

```bash
npx hexo clean
npx hexo generate   # 生成静态文件到 public/
npx hexo server     # 本地预览
```

## 第二步：一步步配置

安知鱼配置项特别多，我的办法是照着官方文档**一项一项过**，不跳。顺序大概是这样：

1. **头像和图标**：头像、favicon、PWA 图标都换成自己的。注意 favicon 别和主题同名文件放一起，会被主题的覆盖，我是单独建了 `source/img/icon/` 目录放的。
2. **首页横幅技能墙**：首页顶部左边大字座右铭，右边是我 Java 后端那套工具的技能墙（Java、Spring Boot、MyBatis、MySQL、Redis 这些），下面三张分类卡片。这是主题自带的 `home_top`，不用自己写页面。
3. **关于页**：头像周围一圈标签气泡，下面技能、职业、住在郑州、INFJ、王者荣耀和星露谷、凡人修仙传、邓紫棋，一张张卡片拼起来的。
4. **菜单和社交链接**：首页 / 文章（归档、分类、标签）/ 我的（相册、说说、项目、音乐馆、追番）/ 友链（友人帐、留言板、朋友圈）/ 关于。社交图标我只留了 GitHub 和 Bilibili 两个，多了没用。
5. **功能件**：本地搜索、暗色模式跟随系统、字数统计、访问量、PWA、右键菜单、音乐球（歌单放的邓紫棋）、代码高亮 mac 风、字体换成霞鹜文楷、CDN 走免费的 jsDelivr。

背景我选的纯白，主题色用回默认蓝。之前试过奶油黄底加橙色，看着像另一个人的博客，还是白底蓝字干净。

### 一定要清的默认配置

这是最容易漏的：主题默认配置里带着作者本人的东西，不清掉就直接上线了。我清掉的有：

- **打赏二维码**：默认开着，还是主题作者的微信和支付宝收款码。`reward.enable` 关掉，控制台里残留的二维码卡片也要一起去掉。
- **作者所在地**：默认是长沙，改成郑州。
- **建站时间**：默认 2021 年，运行天数会显示好几年，改成我自己的 2026-12-19。
- **站点验证**：这里有个坑，`site_verification: []` 写空数组**不管用**，主题配置合并的时候默认的 xxx 占位验证标签还在，必须写 `site_verification: false` 才真的清掉。
- **默认外链**：导航、社交、页脚里指向主题作者站点的链接，全部换成自己的或者删掉。

## 第三步：部署到 GitHub Pages

仓库名必须是 `用户名.github.io`，我的是 `gukeyang/gukeyang.github.io`，这样访问地址就是 `https://gukeyang.github.io`，不用再配路径。

部署用 GitHub Actions：仓库里放一个 `.github/workflows/deploy.yml`，每次 push 到 main 就自动 `npm ci`、生成、发布。然后去仓库 Settings → Pages，把 Source 选成 **GitHub Actions**。之后我只管写文章推送，上线是自动的。

发一篇文章就是：

```bash
npx hexo new "文章标题"
# 编辑 source/_posts/ 下生成的文件，写完推送
git add . && git commit -m "新文章" && git push
```

文章头部的 front-matter 我固定写这些：标题、日期、分类、标签、封面、描述、开目录、开评论。封面图放 `source/img/` 下面，引用本地路径，不依赖外链图床，免得哪天图床挂了全站开天窗。

## 第四步：评论用 Twikoo

评论我一开始用的是 giscus（把 GitHub Discussions 当评论区），后来换成了 **Twikoo**：访客不用登录、填个昵称就能评论，还带表情面板，门槛低很多。代价是要自己搭一个免费后端，流转是这样的：

- **博客本体**：Hexo 生成的静态页，放在 GitHub Pages。
- **评论后端**：Twikoo 部署在 Netlify（免费版），负责收发评论。
- **评论数据**：存在 MongoDB Atlas 免费集群里，512MB，纯文字评论够用很久。

开通顺序：先注册 MongoDB Atlas 建免费集群拿到连接串，再用 GitHub 登录 Netlify 部署 Twikoo，把连接串填进环境变量，最后把 Netlify 给的地址填进 `_config.anzhiyu.yml` 的 `twikoo.envId`，`comments.use` 设为 `Twikoo`。第一次打开评论区时，在 Twikoo 内嵌管理面板里设好管理员密码，就能管评论了。

一个小提醒：输入框里选表情显示的是表情代码，发送出去就变成表情了，不是坏了。

## 踩过的坑

除了上面说的，再记几个实打实遇到的：

- **归档页顶部白底白字**：归档、标签这些非首页，标题是白字，但主题没把顶部背景图写进这些页面的 header，白字压白底根本看不见。最后在自定义 CSS 里给 `#page-header.not-home-page` 加了 banner 图加深色遮罩才好。
- **404 图被覆盖**：404 页背景图如果命名成 `404.jpg`，会被主题同名文件覆盖，我改名成 `404-misaka.jpg` 才生效。favicon 是同类问题，凡是和主题文件同名的都小心。
- **打字机副标题不显示**：首页打字机副标题只在顶部大图区渲染，我首页用技能墙顶掉了大图区，配置开了也不显示。最后我选择关掉打字机，保技能墙。
- **零篇文章首页 404**：我把示例文章全删之后，Hexo 不生成首页了。加了个兜底脚本，没文章时生成空首页，有文章自动不干预。这篇发出来之后它就用不上了，但留着防手滑。
- **部署排队**：有一次 Actions 卡在下载 Node 上十几分钟，后面的部署全排队。不是配置错了，取消重跑就行，别慌着改代码。

## 现在的样子

博客就这样上线了：白底、默认蓝、御坂美琴头像、技能墙横幅、邓紫棋歌单、评论能用、手机电脑都能看。后面我会慢慢往里发东西，Java、AI 短剧、副业折腾，想到什么写什么。

经常笑一笑，生活没烦恼。开站大吉。
