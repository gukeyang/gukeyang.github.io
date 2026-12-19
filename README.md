# Su的小站

Hexo + 安知鱼主题。https://gukeyang.github.io

换电脑继续写：

```bash
git clone https://github.com/gukeyang/gukeyang.github.io.git
cd gukeyang.github.io
npm install
npx hexo new "文章标题"
# 写 source/_posts/ 下的 md
git add . && git commit -m "new post" && git push
```

推送 main 后 GitHub Actions 自动部署。
