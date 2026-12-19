// 音乐馆：尽早设置 body type，深色全宽样式不依赖主题 CDN 脚本
if(window.location.pathname.startsWith('/music/'))document.body.dataset.type='music';
(function(){
  function initSkills(){
    document.querySelectorAll('#about-page .author-img img').forEach(function(img){if(img.dataset.lazySrc){img.src=img.dataset.lazySrc;img.removeAttribute('data-lazy-src');}});
    document.querySelectorAll('#skills-tags-group-all .tags-group-icon').forEach(function(tile){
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
// 朋友圈鱼塘：本地 friends.json 渲染（无后端）
(function(){
  function render(){
    var root=document.getElementById('hexo-circle-of-friends-root');
    var rand=document.getElementById('random-post');
    if(!root&&!rand)return;
    fetch('/json/friends.json').then(function(r){return r.json()}).then(function(list){
      if(rand&&list.length){
        var p=list[Math.floor(Math.random()*list.length)];
        rand.innerHTML='<div style="padding:.8rem 1rem;background:var(--anzhiyu-card-bg,#fff);border-radius:12px">挖掘时找到了来自友链 <b>'+p.author+'</b> 的文章：<a href="'+p.link+'" target="_blank">'+p.title+'</a></div>';
      }
      if(root){
        var h='<h2 style="margin:.8rem 0">🐟 鱼塘</h2><div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:12px">';
        list.forEach(function(p){h+='<a href="'+p.link+'" target="_blank" style="display:block;padding:1rem;border-radius:14px;background:var(--anzhiyu-card-bg,#fff);box-shadow:0 2px 10px rgba(0,0,0,.06);color:inherit;text-decoration:none"><div style="font-weight:700;line-height:1.5">'+p.title+'</div><div style="opacity:.65;font-size:.85em;margin-top:.5rem">'+p.author+' · '+p.date+'</div></a>'});
        root.innerHTML=h+'</div>';
      }
    }).catch(function(){});
  }
  render(); document.addEventListener('pjax:complete',render);
})();
