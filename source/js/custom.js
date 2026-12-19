// 音乐馆：尽早设置 body type，深色全宽样式不依赖主题 CDN 脚本
if(window.location.pathname.startsWith('/music/'))document.body.dataset.type='music';
if(window.location.pathname.startsWith('/fcircle/'))document.body.dataset.type='fcircle';
(function(){
  function initSkills(){
    document.querySelectorAll('#about-page .author-img img, #about-page .comic-item-cover img, #about-page .careers img').forEach(function(img){if(img.dataset.lazySrc){img.src=img.dataset.lazySrc;img.removeAttribute('data-lazy-src');}});
    document.querySelectorAll('#skills-tags-group-all .tags-group-icon:not(#flink-banners .tags-group-icon)').forEach(function(tile){
      var img=tile.querySelector('img');if(!img)return;
      if(img.dataset.lazySrc){img.src=img.dataset.lazySrc;img.removeAttribute('data-lazy-src');}
      var name=img.getAttribute('alt')||img.getAttribute('title')||'';
      tile.dataset.name=name;tile.title=name;
      if(name&&!tile.querySelector('.skill-name')){var s=document.createElement('span');s.className='skill-name';s.textContent=name;tile.appendChild(s);}
    });
  }
  document.addEventListener('DOMContentLoaded',initSkills);
  document.addEventListener('pjax:complete',initSkills);
  document.addEventListener('pjax:success',initSkills);
  if(document.readyState!=='loading')initSkills();
})();

// 音乐馆修复：主题 getCustomPlayList 写死了作者歌单，覆盖为本站歌单（邓紫棋精选）
(function(){
  var PLAYLIST_ID='5279377564', SERVER='netease';
  function loadPlaylist(){
    if(!window.location.pathname.startsWith('/music/'))return;
    var box=document.getElementById('anMusic-page-meting');
    if(!box)return;
    var params=new URLSearchParams(window.location.search);
    var id=params.get('id')||PLAYLIST_ID;
    var server=params.get('server')||SERVER;
    box.innerHTML='<meting-js id="'+id+'" server="'+server+'" type="playlist" api="/json/music.json" mutex="true" preload="auto" theme="var(--anzhiyu-main)" order="list" list-max-height="calc(100vh - 169px)"></meting-js>';
    var btn=document.getElementById('anMusicBtnGetSong');
    if(btn)btn.title='随机播放一首邓紫棋';
    if(typeof anzhiyu!=='undefined'&&anzhiyu.changeMusicBg)anzhiyu.changeMusicBg(false);
  }
  function patch(){
    if(typeof anzhiyu==='undefined')return;
    anzhiyu.getCustomPlayList=loadPlaylist;
    // 随机按钮：在当前歌单内随机播放，不再请求主题的外部曲库
    anzhiyu.cacheAndPlayMusic=function(){
      var page=document.getElementById('anMusic-page');
      var meting=page&&page.querySelector('meting-js');
      if(meting&&meting.aplayer&&meting.aplayer.list.audios.length){
        var list=meting.aplayer.list;
        list.switch(Math.floor(Math.random()*list.audios.length));
        meting.aplayer.play();
      }
    };
    // 切换按钮：本站只有一个歌单，提示即可，避免重复加载叠加事件
    anzhiyu.changeMusicList=function(){
      if(anzhiyu.snackbarShow)anzhiyu.snackbarShow('当前歌单：G.E.M.邓紫棋精选');
    };
  }
  document.querySelectorAll('meting-js').forEach(function(el){el.setAttribute('api','/json/music.json');});
  patch();
  document.addEventListener('pjax:complete',patch);
  // 兜底：主题脚本 CDN 失败时也把歌单装上
  document.addEventListener('DOMContentLoaded',function(){
    setTimeout(function(){
      var box=document.getElementById('anMusic-page-meting');
      if(box&&!box.querySelector('meting-js'))loadPlaylist();
    },800);
  });
})();
// 即刻说说改名为说说（主题写死的卡片小字）
(function(){
  function rename(){
    document.querySelectorAll('.author-content-item-tips').forEach(function(el){
      if(el.textContent.trim()==='即刻说说')el.textContent='说说';
    });
  }
  rename();
  document.addEventListener('pjax:complete',rename);
  document.addEventListener('DOMContentLoaded',rename);
})();
// 友链/朋友圈复刻 xiowo：头像墙滚动、钓鱼刷新、鱼塘卡片、申请勾选
(function(){
  var cache=null;
  function esc(x){return String(x||'').replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
  function load(){return cache?Promise.resolve(cache):fetch('/json/friends.json?v=20261219f',{cache:'no-store'}).then(function(r){return r.json()}).then(function(l){
    // 显式按日期倒序（同日保持原顺序），DOM 顺序即显示顺序
    cache=l.map(function(p,i){return{p:p,i:i}}).sort(function(a,b){return a.p.date<b.p.date?1:a.p.date>b.p.date?-1:a.i-b.i}).map(function(x){return x.p});
    return cache})}
  window.fetchRandomPost=function(){
    var box=document.getElementById('random-post');if(!box)return;
    var btn=document.querySelector('.random-post-start');
    if(btn){btn.classList.remove('su-spinning');void btn.offsetWidth;btn.classList.add('su-spinning')}
    box.classList.add('su-fading');
    load().then(function(list){
      if(!list.length)return;
      var p=list[Math.floor(Math.random()*list.length)];
      setTimeout(function(){
        box.innerHTML='挖掘时找到了来自友链 <img class="su-random-avatar" src="'+esc(p.avatar)+'" alt="" onerror="this.style.display=\'none\'"> <b>'+esc(p.author)+'</b> 的文章：<a class="random-friends-post" href="'+esc(p.link)+'" target="_blank" rel="noopener">'+esc(p.title)+'</a>';
        box.classList.remove('su-fading');
      },240);
    }).catch(function(){box.classList.remove('su-fading')});
  };
  function hue(s){var h=0;for(var i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))%360;return h}
  function fish(){
    var root=document.getElementById('hexo-circle-of-friends-root');if(!root||root.dataset.suDone)return;
    var tips=document.querySelector('.fcirclePage .author-content-item-tips');
    if(tips)tips.textContent='朋友圈';
    load().then(function(list){
      root.dataset.suDone='1';
      var authors={};list.forEach(function(p){authors[p.author]=1});
      var shown=12;
      var fallbacks=['/img/wallpaper-cloud-sunset.webp','/img/banner.webp','/img/fanren-bg.jpg','/img/album/gate.jpg','/img/album/chongqing.jpg'];
      function card(p,i){
        var h=hue(p.author||'鱼'),initial=esc((p.author||'鱼').charAt(0));
        var fb=fallbacks[(h+i)%fallbacks.length];
        var cover='<img class="su-fish-cover" src="'+esc(p.avatar||p.cover||fb)+'" data-fallback="'+esc(p.cover||fb)+'" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="if(this.dataset.fallback&&this.src.indexOf(this.dataset.fallback)<0)this.src=this.dataset.fallback;else this.remove()">';
        return '<a class="su-fish-card" data-index="'+i+'" href="'+esc(p.link)+'" target="_blank" rel="noopener">'
          +'<div class="su-fish-body"><div class="su-fish-title">'+esc(p.title)+'</div>'
          +'<div class="su-fish-meta"><span class="su-fish-pill"><span class="su-fish-avatar" style="background:linear-gradient(135deg,hsl('+h+',65%,55%),hsl('+((h+50)%360)+',65%,45%))">'+initial+'<img src="'+esc(p.avatar)+'" alt="" referrerpolicy="no-referrer" onerror="this.remove()"></span><span>'+esc(p.author)+'</span></span><span class="su-fish-pill su-fish-date">📅 '+esc(p.date)+'</span></div></div>'
          +'<div class="su-fish-coverwrap">'+cover+'</div></a>';
      }
      // 显式分行渲染：每行一个 flex 容器装 3 张卡，顺序写死在 DOM 里，
      // 不依赖 CSS grid 自动排布，中间不可能出现空位或乱序。
      function rowsHtml(from,to){
        var h='';
        for(var r=from;r<to;r+=3){
          h+='<div class="su-fish-row">';
          for(var c=r;c<Math.min(r+3,to);c++)h+=card(list[c],c);
          h+='</div>';
        }
        return h;
      }
      root.innerHTML='<div class="su-fish-head"><h2>🐟 鱼塘</h2></div><div class="su-fish-rows"></div>'
        +(shown<list.length?'<button class="su-fish-more" type="button">加载更多</button>':'');
      var rowsBox=root.querySelector('.su-fish-rows');
      rowsBox.innerHTML=rowsHtml(0,Math.min(shown,list.length));
      var more=root.querySelector('.su-fish-more');
      if(more)more.onclick=function(){
        var from=shown;shown=Math.min(shown+12,list.length);
        rowsBox.insertAdjacentHTML('beforeend',rowsHtml(from,shown));
        if(shown>=list.length)more.remove();
      };
    }).catch(function(){});
  }
  function wall(){
    var wrap=document.querySelector('#flink-banners .tags-group-wrapper');if(!wrap||wrap.dataset.suDone)return;
    wrap.dataset.suDone='1';
    // 主题头像墙下标算错：友链少时只上墙前2家。这里读友链卡片数据重建，全部友链轮流上墙
    var friends=[].slice.call(document.querySelectorAll('.anzhiyu-flink-list .cf-friends-link')).map(function(a){
      var img=a.querySelector('img.cf-friends-avatar')||a.querySelector('img');
      return {name:a.title||'',href:a.href,avatar:img?(img.getAttribute('cf-src')||img.getAttribute('data-lazy-src')||img.src):''};
    }).filter(function(f){return f.avatar});
    if(friends.length){
      var pairHtml=function(a,b){
        var icon=function(f){return '<a class="tags-group-icon no-text-decoration" href="'+esc(f.href)+'" title="'+esc(f.name)+'" target="_blank" rel="noopener"><img class="no-lightbox" title="'+esc(f.name)+'" src="'+esc(f.avatar)+'" alt="'+esc(f.name)+'" referrerpolicy="no-referrer" onerror="this.onerror=null;this.src=\'/img/wallpaper-cloud-sunset.webp\'"></a>'};
        return '<div class="tags-group-icon-pair">'+icon(a)+icon(b)+'</div>';
      };
      var half='';
      for(var i=0;i<14;i++)half+=pairHtml(friends[(i*2)%friends.length],friends[(i*2+1)%friends.length]);
      wrap.innerHTML=half+half; // 两半相同，rowup 滚动无缝
    }
    // 横幅按钮：随机访问 + 申请友链（主题默认需后端才显示，这里用本站数据补齐）
    var top=document.querySelector('#flink-banners .banner-top-box');
    if(top&&!top.querySelector('.su-banner-btns')){
      var links=[].slice.call(document.querySelectorAll('.anzhiyu-flink-list .cf-friends-link')).map(function(a){return a.href});
      var g=document.createElement('div');g.className='banner-button-group su-banner-btns';
      g.innerHTML='<a class="banner-button secondary no-text-decoration" href="javascript:void(0)"><span class="banner-button-text">随机访问</span></a>'
        +'<a class="banner-button no-text-decoration" href="javascript:void(0)"><span class="banner-button-text">申请友链</span></a>';
      g.children[0].onclick=function(){if(links.length)window.open(links[Math.floor(Math.random()*links.length)],'_blank')};
      g.children[1].onclick=function(){var t=document.querySelector('.flink-apply-checks')||document.getElementById('post-comment');if(t)t.scrollIntoView({behavior:'smooth',block:'center'})};
      top.appendChild(g);
    }
  }
  function checks(){
    var boxes=document.querySelectorAll('.flink-check'),hint=document.getElementById('flink-apply-hint');
    if(!boxes.length||!hint||hint.dataset.suDone)return;hint.dataset.suDone='1';
    boxes.forEach(function(b){b.addEventListener('change',function(){
      var ok=[].every.call(boxes,function(x){return x.checked});
      hint.classList.toggle('ready',ok);
      hint.innerHTML=ok?'都符合啦，去<a href="/comments/">留言板</a>留言申请即可，添加后会自动订阅到友链朋友圈 🎉':'勾选上方的四个复选框即可申请友链 OvO';
      
    })});
  }
  function commentHint(){
    var head=document.querySelector('#post-comment .comment-head');
    if(!head||document.querySelector('.su-comment-hint'))return;
    var d=document.createElement('div');d.className='su-comment-hint';
    d.innerHTML='无需登录，填昵称即可评论；昵称填 QQ 号会自动补全昵称和邮箱，邮箱填 QQ 邮箱会显示 QQ 头像；点输入框下方表情图标可选表情。';
    head.after(d);
  }
  function init(){commentHint();wall();checks();fish();if(document.getElementById('random-post')&&!document.getElementById('random-post').textContent.trim())fetchRandomPost()}
  init();document.addEventListener('pjax:complete',init);document.addEventListener('DOMContentLoaded',init);
})();

// 首页轮播修复：主题 top.pug 在有说说数据时不加载 Swiper 脚本，
// 而说说条 home_essay 关闭时 bbTimeList 也不加载，导致 Swiper 未定义、
// 轮播区整块空白。这里自托管加载并初始化，覆盖主题的 initBlogSlider。
(function(){
  var loading=null;
  function loadSwiper(){
    if(window.Swiper)return Promise.resolve();
    if(loading)return loading;
    loading=new Promise(function(resolve,reject){
      var s=document.createElement('script');
      s.src='/js/vendor/swiper.min.js';
      s.onload=resolve;s.onerror=reject;
      document.head.appendChild(s);
    });
    return loading;
  }
  function init(){
    var box=document.getElementById('swiper_container');
    if(!box||box.dataset.suSwiper)return;
    // 首页顶部封面不走懒加载占位，立即换真图，避免轮播/推荐卡空白
    document.querySelectorAll('#home_top img[data-lazy-src]').forEach(function(img){
      img.src=img.dataset.lazySrc;img.removeAttribute('data-lazy-src');
    });
    if(box.swiper){box.dataset.suSwiper='1';box.classList.add('su-swiper-ready');return;}
    loadSwiper().then(function(){
      if(!document.body.contains(box)||box.dataset.suSwiper)return;
      box.dataset.suSwiper='1';
      var swiper=new Swiper(box,{
        passiveListeners:true,spaceBetween:30,effect:'fade',speed:600,
        fadeEffect:{crossFade:true},loop:true,
        autoplay:{disableOnInteraction:true,delay:3000},
        mousewheel:{passive:true},
        pagination:{el:'.blog-slider__pagination',clickable:true}
      });
      box.classList.add('su-swiper-ready');
      box.addEventListener('mouseenter',function(){swiper.autoplay.stop()});
      box.addEventListener('mouseleave',function(){swiper.autoplay.start()});
    }).catch(function(){});
  }
  window.initBlogSlider=init;
  init();
  document.addEventListener('DOMContentLoaded',init);
  document.addEventListener('pjax:complete',init);
})();

// 兜底：外部脚本失败时也不让封面空白/PAGE_NAME残留
(function(){
  function fix(){
    var pn=document.getElementById('page-name');
    if(pn&&pn.textContent.trim()==='PAGE_NAME'){
      pn.textContent=document.title.split(' | ')[0].split(' - ')[0]||'Su的小站';
    }
    // 主题懒加载没启动时，强制把封面等图片的真实地址填上
    if(!window.lazyLoadInstance){
      document.querySelectorAll('img[data-lazy-src]').forEach(function(img){
        img.src=img.getAttribute('data-lazy-src');
        img.removeAttribute('data-lazy-src');
      });
    }
  }
  document.addEventListener('DOMContentLoaded',function(){setTimeout(fix,800);});
  document.addEventListener('pjax:complete',function(){setTimeout(fix,300);});
  if(document.readyState!=='loading')setTimeout(fix,800);
})();

// 赞赏名单占位版：只有「虚位以待」时隐藏金额/日期/更新时间，人数显示 0，不装作已有赞赏者
(function(){
  function fixRewardPlaceholder(){
    var card=document.getElementById('about-reward');
    if(!card)return;
    var names=card.querySelectorAll('.reward-list-item-name');
    if(names.length!==1||names[0].textContent.trim()!=='虚位以待')return;
    names[0].textContent='虚位以待 · 等你来充电';
    var item=names[0].closest('.reward-list-item');
    if(item){
      item.classList.add('su-reward-placeholder');
      var group=item.querySelector('.reward-list-bottom-group');
      if(group)group.style.display='none';
    }
    var update=card.querySelector('.reward-list-updateDate');
    if(update)update.style.display='none';
    var people=card.querySelector('#people b');
    if(people)people.textContent='0';
  }
  document.addEventListener('DOMContentLoaded',fixRewardPlaceholder);
  document.addEventListener('pjax:complete',fixRewardPlaceholder);
  if(document.readyState!=='loading')fixRewardPlaceholder();
})();

// 页脚友链兜底：主题随机脚本没跑时固定显示全部友链（含安知鱼/Hexo），不留空列
(function(){
  var FRIENDS=[
    ['Mo的记事簿','https://blog.xiowo.net/'],
    ['Keaeye','https://blog.keaeye.fun/'],
    ['安知鱼','https://blog.anheyu.com/'],
    ['Hexo','https://hexo.io/']
  ];
  function fill(){
    var box=document.getElementById('friend-links-in-footer');
    if(!box||box.children.length)return;
    box.innerHTML=FRIENDS.map(function(f){
      return '<a class="footer-item" href="'+f[1]+'" target="_blank" rel="noopener nofollow">'+f[0]+'</a>';
    }).join('')+'<a class="footer-item" href="/link/">更多</a>';
  }
  document.addEventListener('DOMContentLoaded',function(){setTimeout(fill,1200);});
  document.addEventListener('pjax:complete',function(){setTimeout(fill,1200);});
  if(document.readyState!=='loading')setTimeout(fill,1200);
})();
