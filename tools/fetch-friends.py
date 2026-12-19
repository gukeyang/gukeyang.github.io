#!/usr/bin/env python3
"""抓友链 RSS/Atom 生成 source/json/friends.json（朋友圈鱼塘数据）。
GitHub Actions 每天自动跑；本地也可手动跑：python3 tools/fetch-friends.py
只用标准库。单家抓取失败时保留该家旧数据，不清空。
"""
import json
import re
import sys
import urllib.request
import xml.etree.ElementTree as ET
from datetime import datetime, timezone
from email.utils import parsedate_to_datetime
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "source" / "json" / "friends.json"
PER_AUTHOR = 8  # 每家最多保留篇数

FRIENDS = [
    {"author": "Mo的记事簿", "site": "https://blog.xiowo.net/",
     "avatar": "https://blog.xiowo.net/img/avatar.png",
     "feed": "https://blog.xiowo.net/rss.xml"},
    {"author": "Keaeye", "site": "https://blog.keaeye.fun/",
     "avatar": "https://blog.keaeye.fun/favicon.ico",
     "feed": "https://blog.keaeye.fun/atom.xml"},
    {"author": "安知鱼", "site": "https://blog.anheyu.com/",
     "avatar": "https://github.com/anzhiyu-c.png",
     "feed": "https://blog.anheyu.com/rss.xml"},
    {"author": "Hexo", "site": "https://hexo.io/",
     "avatar": "https://hexo.io/icon/favicon-196x196.png",
     "feed": "https://hexo.io/atom.xml"},
]

ATOM = "{http://www.w3.org/2005/Atom}"
IMG_RE = re.compile(r'<img[^>]+src=["\']([^"\']+)["\']', re.I)


def parse_date(s):
    if not s:
        return ""
    s = s.strip()
    try:  # RFC822 (RSS pubDate)
        return parsedate_to_datetime(s).strftime("%Y-%m-%d")
    except Exception:
        pass
    try:  # ISO8601 (Atom updated/published)
        return datetime.fromisoformat(s.replace("Z", "+00:00")).strftime("%Y-%m-%d")
    except Exception:
        return s[:10]


def first_img(html):
    if not html:
        return ""
    m = IMG_RE.search(html)
    return m.group(1) if m and m.group(1).startswith("http") else ""


def fetch(friend):
    req = urllib.request.Request(friend["feed"], headers={"User-Agent": "Mozilla/5.0 SuBlogFriendsBot"})
    with urllib.request.urlopen(req, timeout=30) as r:
        root = ET.fromstring(r.read())
    posts = []
    if root.tag == ATOM + "feed":  # Atom
        for e in root.findall(ATOM + "entry"):
            title = (e.findtext(ATOM + "title") or "").strip()
            link = ""
            for l in e.findall(ATOM + "link"):
                if l.get("rel") in (None, "alternate"):
                    link = l.get("href", "")
                    break
            date = parse_date(e.findtext(ATOM + "published") or e.findtext(ATOM + "updated"))
            cover = first_img(e.findtext(ATOM + "content") or e.findtext(ATOM + "summary"))
            if title and link:
                posts.append((title, link, date, cover))
    else:  # RSS 2.0
        for item in root.iter("item"):
            title = (item.findtext("title") or "").strip()
            link = (item.findtext("link") or "").strip()
            date = parse_date(item.findtext("pubDate"))
            cover = first_img(item.findtext("{http://purl.org/rss/1.0/modules/content/}encoded")
                              or item.findtext("description"))
            enc = item.find("enclosure")
            if not cover and enc is not None and (enc.get("type") or "").startswith("image"):
                cover = enc.get("url", "")
            if title and link:
                posts.append((title, link, date, cover))
    return posts[:PER_AUTHOR]


def main():
    old = []
    if OUT.exists():
        try:
            old = json.loads(OUT.read_text(encoding="utf-8"))
        except Exception:
            old = []
    old_cover = {p["link"]: p.get("cover", "") for p in old}
    result, failed = [], []
    for f in FRIENDS:
        try:
            posts = fetch(f)
            if not posts:
                raise ValueError("empty feed")
            for title, link, date, cover in posts:
                result.append({
                    "title": title, "link": link, "date": date,
                    "author": f["author"], "site": f["site"],
                    "avatar": f["avatar"],
                    "cover": cover or old_cover.get(link, ""),
                })
            print(f"ok {f['author']}: {len(posts)}")
        except Exception as e:  # 失败保留旧数据
            failed.append(f["author"])
            kept = [p for p in old if p.get("author") == f["author"]]
            result.extend(kept)
            print(f"FAIL {f['author']}: {e} (kept {len(kept)} old)", file=sys.stderr)
    if not result:
        print("no posts at all, keep old file", file=sys.stderr)
        return 1
    result.sort(key=lambda p: p["date"], reverse=True)
    OUT.write_text(json.dumps(result, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    print(f"wrote {len(result)} posts, updated {datetime.now(timezone.utc).isoformat()}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
