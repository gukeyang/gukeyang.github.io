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
