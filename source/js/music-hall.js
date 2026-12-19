/* 音乐馆：全屏沉浸式播放器（唱片/歌词/底部控制/抽屉歌单），歌单 G.E.M.邓紫棋精选 */
(function () {
  var state = null;

  function fmt(s) {
    if (!isFinite(s) || s < 0) s = 0;
    var m = Math.floor(s / 60), sec = Math.floor(s % 60);
    return m + ':' + (sec < 10 ? '0' : '') + sec;
  }
  function esc(s) { return String(s || '').replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  function parseLrc(text) {
    var lines = [];
    text.split(/\r?\n/).forEach(function (row) {
      var times = [], m, re = /\[(\d+):(\d+(?:\.\d+)?)\]/g;
      while ((m = re.exec(row))) times.push(parseInt(m[1], 10) * 60 + parseFloat(m[2]));
      var txt = row.replace(/\[[^\]]*\]/g, '').trim();
      if (!txt) return;
      times.forEach(function (t) { lines.push({ t: t, txt: txt }); });
    });
    lines.sort(function (a, b) { return a.t - b.t; });
    return lines;
  }

  function init() {
    var root = document.getElementById('music-hall');
    if (!root) { document.documentElement.classList.remove('mh-on'); return; }
    if (root.dataset.mhInit) return;
    root.dataset.mhInit = '1';
    document.documentElement.classList.add('mh-on');

    root.innerHTML =
      '<div class="mh-bg"></div><div class="mh-shade"></div>' +
      '<div class="mh-top"><div class="mh-brand">音乐馆<small>MUSIC HALL · G.E.M.邓紫棋</small></div>' +
      '<div class="mh-top-btns"><button class="mh-icon-btn" id="mh-fs" title="全屏">⛶</button>' +
      '<a class="mh-icon-btn" href="/" title="回首页">⌂</a></div></div>' +
      '<div class="mh-main">' +
        '<div class="mh-disc-wrap"><div class="mh-disc" id="mh-disc"><img id="mh-cover" alt="封面"></div><div class="mh-arm" id="mh-arm"></div></div>' +
        '<div class="mh-side"><div class="mh-title" id="mh-title">加载中…</div><div class="mh-artist" id="mh-artist">G.E.M.邓紫棋精选歌单</div>' +
        '<div class="mh-lyrics" id="mh-lyrics"><div class="mh-lyrics-inner" id="mh-lyrics-inner"></div></div></div>' +
      '</div>' +
      '<div class="mh-bar">' +
        '<div class="mh-progress"><span id="mh-cur">0:00</span><input type="range" id="mh-seek" min="0" max="1000" value="0"><span id="mh-dur">0:00</span></div>' +
        '<div class="mh-controls">' +
          '<div class="mh-bar-side left"><span class="mh-now-mini" id="mh-mini"></span></div>' +
          '<button class="mh-btn small" id="mh-mode" title="播放模式">☰</button>' +
          '<button class="mh-btn" id="mh-prev" title="上一首">⏮</button>' +
          '<button class="mh-btn main" id="mh-play" title="播放/暂停">▶</button>' +
          '<button class="mh-btn" id="mh-next" title="下一首">⏭</button>' +
          '<button class="mh-btn small" id="mh-list-btn" title="歌单">♫</button>' +
          '<div class="mh-bar-side right"><span style="font-size:15px">🔊</span><input type="range" class="mh-vol" id="mh-vol" min="0" max="100" value="70"></div>' +
        '</div>' +
      '</div>' +
      '<div class="mh-mask" id="mh-mask"></div>' +
      '<aside class="mh-drawer" id="mh-drawer"><div class="mh-drawer-head"><h3>G.E.M.邓紫棋精选</h3><p id="mh-count">歌单</p>' +
      '<input class="mh-search" id="mh-search" placeholder="搜索歌曲…"></div><div class="mh-list" id="mh-list"></div></aside>' +
      '<div class="mh-loading" id="mh-loading">正在加载歌单…</div>';

    var $ = function (id) { return root.querySelector('#' + id); };
    var audio = new Audio();
    audio.preload = 'auto';
    audio.volume = 0.7;
    state = { tracks: [], idx: 0, mode: 'list', lyrics: [], lyricIdx: -1, audio: audio, root: root, wantPlay: false };

    function setPlayingUI(playing) {
      $('mh-play').textContent = playing ? '⏸' : '▶';
      $('mh-disc').classList.toggle('playing', playing);
      $('mh-arm').classList.toggle('on', playing);
    }
    function renderList(filter) {
      var kw = (filter || '').trim().toLowerCase();
      $('mh-list').innerHTML = state.tracks.map(function (tr, i) {
        if (kw && tr.name.toLowerCase().indexOf(kw) < 0) return '';
        return '<div class="mh-item' + (i === state.idx ? ' active' : '') + '" data-i="' + i + '">' +
          '<img loading="lazy" src="' + esc(tr.pic) + '" alt=""><div class="t"><div class="n">' + esc(tr.name) + '</div>' +
          '<div class="a">' + esc(tr.artist) + '</div></div>' +
          '<span class="mh-eq"><i></i><i></i><i></i></span><span class="idx">' + (i + 1) + '</span></div>';
      }).join('') || '<div style="padding:24px;text-align:center;opacity:.6">没找到这首歌</div>';
      root.querySelectorAll('.mh-item').forEach(function (el) {
        el.addEventListener('click', function () { playAt(parseInt(el.dataset.i, 10), true); });
      });
    }
    function renderLyrics() {
      var box = $('mh-lyrics-inner');
      if (!state.lyrics.length) {
        box.innerHTML = '<div class="mh-line empty active">纯音乐 / 暂无歌词</div>';
        return;
      }
      box.innerHTML = state.lyrics.map(function (l, i) {
        return '<div class="mh-line" data-i="' + i + '">' + esc(l.txt) + '</div>';
      }).join('');
      box.querySelectorAll('.mh-line').forEach(function (el) {
        el.addEventListener('click', function () {
          audio.currentTime = state.lyrics[parseInt(el.dataset.i, 10)].t;
          audio.play();
        });
      });
      state.lyricIdx = -1;
      box.style.transform = 'translateY(0)';
    }
    function loadLyrics(tr) {
      state.lyrics = [];
      renderLyrics();
      if (!tr.lrc) return;
      fetch(tr.lrc).then(function (r) { return r.text(); }).then(function (txt) {
        if (state.tracks[state.idx] !== tr) return;
        state.lyrics = parseLrc(txt);
        renderLyrics();
      }).catch(function () {});
    }
    function playAt(i, autoplay) {
      if (!state.tracks.length) return;
      state.idx = (i + state.tracks.length) % state.tracks.length;
      var tr = state.tracks[state.idx];
      audio.src = tr.url;
      $('mh-title').textContent = tr.name;
      $('mh-artist').textContent = tr.artist;
      $('mh-mini').textContent = tr.name + ' · ' + tr.artist;
      var cover = $('mh-cover');
      cover.onerror = function () { cover.onerror = null; cover.src = '/img/avatar.jpg'; };
      cover.src = tr.pic;
      root.querySelector('.mh-bg').style.backgroundImage = 'url(' + tr.pic + ')';
      document.title = tr.name + ' - 音乐馆 | Su的小站';
      $('mh-seek').value = 0;
      $('mh-cur').textContent = '0:00';
      renderList($('mh-search').value);
      loadLyrics(tr);
      state.wantPlay = !!autoplay;
      if (autoplay) {
        document.querySelectorAll('audio').forEach(function (a) { if (a !== audio) a.pause(); });
        audio.play().catch(function () { setPlayingUI(false); });
      }
    }
    function next(auto) {
      if (state.mode === 'single' && auto) { audio.currentTime = 0; audio.play(); return; }
      if (state.mode === 'random') {
        var n = state.idx;
        while (state.tracks.length > 1 && n === state.idx) n = Math.floor(Math.random() * state.tracks.length);
        playAt(n, true);
      } else playAt(state.idx + 1, true);
    }

    $('mh-play').addEventListener('click', function () {
      if (audio.paused) {
        document.querySelectorAll('audio').forEach(function (a) { if (a !== audio) a.pause(); });
        audio.play().catch(function () {});
      } else audio.pause();
    });
    $('mh-next').addEventListener('click', function () { next(false); });
    $('mh-prev').addEventListener('click', function () { playAt(state.idx - 1, true); });
    $('mh-mode').addEventListener('click', function () {
      var modes = [['list', '☰', '顺序播放'], ['random', '🔀', '随机播放'], ['single', '🔂', '单曲循环']];
      var cur = modes.findIndex(function (m) { return m[0] === state.mode; });
      var nx = modes[(cur + 1) % modes.length];
      state.mode = nx[0];
      this.textContent = nx[1];
      this.title = nx[2];
    });
    $('mh-vol').addEventListener('input', function () { audio.volume = this.value / 100; });
    $('mh-seek').addEventListener('input', function () {
      if (audio.duration) audio.currentTime = audio.duration * this.value / 1000;
    });
    function toggleDrawer(open) {
      $('mh-drawer').classList.toggle('open', open);
      $('mh-mask').classList.toggle('show', open);
      if (open) {
        var act = root.querySelector('.mh-item.active');
        var list = $('mh-list');
        if (act && list) list.scrollTop = Math.max(0, act.offsetTop - list.clientHeight / 2);
      }
    }
    $('mh-list-btn').addEventListener('click', function () { toggleDrawer(!$('mh-drawer').classList.contains('open')); });
    $('mh-mask').addEventListener('click', function () { toggleDrawer(false); });
    $('mh-search').addEventListener('input', function () { renderList(this.value); });
    $('mh-fs').addEventListener('click', function () {
      if (document.fullscreenElement) document.exitFullscreen();
      else if (root.requestFullscreen) root.requestFullscreen();
    });
    root.addEventListener('keydown', function (e) {
      if (e.target.tagName === 'INPUT') return;
      if (e.code === 'Space') { e.preventDefault(); $('mh-play').click(); }
      if (e.code === 'ArrowRight') next(false);
      if (e.code === 'ArrowLeft') playAt(state.idx - 1, true);
    });
    root.tabIndex = 0;

    audio.addEventListener('play', function () { setPlayingUI(true); });
    audio.addEventListener('pause', function () { setPlayingUI(false); });
    audio.addEventListener('ended', function () { next(true); });
    audio.addEventListener('loadedmetadata', function () { $('mh-dur').textContent = fmt(audio.duration); });
    audio.addEventListener('timeupdate', function () {
      $('mh-cur').textContent = fmt(audio.currentTime);
      if (audio.duration) $('mh-seek').value = Math.round(audio.currentTime / audio.duration * 1000);
      if (!state.lyrics.length) return;
      var i = state.lyricIdx;
      while (i + 1 < state.lyrics.length && state.lyrics[i + 1].t <= audio.currentTime) i++;
      while (i >= 0 && state.lyrics[i].t > audio.currentTime) i--;
      if (i !== state.lyricIdx) {
        state.lyricIdx = i;
        var lines = root.querySelectorAll('.mh-line');
        lines.forEach(function (el, j) { el.classList.toggle('active', j === i); });
        if (i >= 0 && lines[i]) {
          var box = $('mh-lyrics'), inner = $('mh-lyrics-inner');
          var y = lines[i].offsetTop - box.clientHeight * 0.42;
          inner.style.transform = 'translateY(' + (-Math.max(0, y - box.clientHeight * 0.2)) + 'px)';
        }
      }
    });
    audio.addEventListener('error', function () {
      if (!audio.src || !state.wantPlay) return;
      $('mh-artist').textContent = '这首暂时播不了，自动下一首…';
      setTimeout(function () { if (state && state.audio === audio) next(false); }, 1500);
    });

    fetch('/json/music.json').then(function (r) { return r.json(); }).then(function (data) {
      state.tracks = data;
      $('mh-count').textContent = '共 ' + data.length + ' 首 · 网易云歌单 5279377564';
      $('mh-loading').remove();
      renderList('');
      playAt(0, false);
      if (new URLSearchParams(location.search).get('list')) toggleDrawer(true);
    }).catch(function () {
      $('mh-loading').textContent = '歌单加载失败，刷新试试';
    });
  }

  function cleanup() {
    if (!document.getElementById('music-hall')) {
      document.documentElement.classList.remove('mh-on');
      if (state) { state.audio.pause(); state = null; }
    }
  }
  document.addEventListener('DOMContentLoaded', init);
  document.addEventListener('pjax:complete', function () { cleanup(); init(); });
  document.addEventListener('pjax:send', cleanup);
  if (document.readyState !== 'loading') init();
})();
