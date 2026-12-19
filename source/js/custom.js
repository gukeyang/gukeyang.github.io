// 音乐馆：尽早设置 body type，深色全宽样式不依赖主题 CDN 脚本
if(window.location.pathname.startsWith('/music/'))document.body.dataset.type='music';
(function(){
  function initSkills(){
    document.querySelectorAll('#about-page .author-img img').forEach(function(img){if(img.dataset.lazySrc){img.src=img.dataset.lazySrc;img.removeAttribute('data-lazy-src');}});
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
  function load(){return cache?Promise.resolve(cache):fetch('/json/friends.json').then(function(r){return r.json()}).then(function(l){cache=l;return l})}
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
      var shown=10;
      function card(p,i){
        var h=hue(p.author||'鱼'),initial=esc((p.author||'鱼').charAt(0));
        var cover=p.cover?'<img class="su-fish-cover" src="'+esc(p.cover)+'" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.remove()">':'';
        return '<a class="su-fish-card" href="'+esc(p.link)+'" target="_blank" rel="noopener">'
          +'<div class="su-fish-body"><div class="su-fish-title">'+esc(p.title)+'</div>'
          +'<div class="su-fish-meta"><span class="su-fish-avatar" style="background:linear-gradient(135deg,hsl('+h+',65%,55%),hsl('+((h+50)%360)+',65%,45%))">'+initial+'<img src="'+esc(p.avatar)+'" alt="" referrerpolicy="no-referrer" onerror="this.remove()"></span><span>'+esc(p.author)+'</span><span>·</span><span>'+esc(p.date)+'</span></div></div>'
          +'<div class="su-fish-coverwrap" style="background:linear-gradient(135deg,hsl('+h+',70%,72%),hsl('+((h+60)%360)+',70%,52%))"><span class="su-fish-initial">'+initial+'</span>'+cover+'</div></a>';
      }
      function render(){
        var h='<div class="su-fish-head"><h2>🐟 鱼塘</h2><span class="su-fish-stats">共 '+list.length+' 篇文章 · '+Object.keys(authors).length+' 位友链博主</span></div><div class="su-fish-grid">';
        list.slice(0,shown).forEach(function(p,i){h+=card(p,i)});
        h+='</div>';
        if(shown<list.length)h+='<button class="su-fish-more" type="button">加载更多</button>';
        root.innerHTML=h;
        var io=new IntersectionObserver(function(es){es.forEach(function(e,i){if(e.isIntersecting){setTimeout(function(){e.target.classList.add('su-in')},(i%4)*70);io.unobserve(e.target)}})},{threshold:.08});
        root.querySelectorAll('.su-fish-card').forEach(function(c){io.observe(c)});
        var more=root.querySelector('.su-fish-more');
        if(more)more.onclick=function(){shown+=10;render()};
      }
      render();
    }).catch(function(){});
  }
  function wall(){
    var wrap=document.querySelector('#flink-banners .tags-group-wrapper');if(!wrap||wrap.dataset.suDone)return;
    wrap.dataset.suDone='1';
    wrap.querySelectorAll('.skill-name').forEach(function(n){n.remove()});
    var pairs=[].slice.call(wrap.children);
    if(!pairs.length)return;
    var guard=0;
    while(wrap.children.length<28&&guard++<10){pairs.forEach(function(n){wrap.appendChild(n.cloneNode(true))})}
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
      hint.innerHTML=ok?'都符合啦，在下方评论区留言申请即可，添加后会自动订阅到友链朋友圈 🎉':'勾选上方的四个复选框即可申请友链 OvO';
      if(ok){var c=document.getElementById('post-comment');if(c)setTimeout(function(){c.scrollIntoView({behavior:'smooth'})},600)}
    })});
  }
  function init(){wall();checks();fish();if(document.getElementById('random-post')&&!document.getElementById('random-post').textContent.trim())fetchRandomPost()}
  init();document.addEventListener('pjax:complete',init);document.addEventListener('DOMContentLoaded',init);
})();
