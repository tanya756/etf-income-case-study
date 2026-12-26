/* Chapter nav, scroll progress, back-to-top, prototype loader, reveal */
(function(){
  var $=function(id){return document.getElementById(id)};
  // 整合作品集時填入網址與專案名稱
  var PORTFOLIO={
    home:{href:'https://tanya756.github.io/portfolio2026/home.html#work'},
    prev:{href:'https://tanya756.github.io/pocket-weather-site/',title:'Pocket Weather'},
    next:{href:'',title:''}
  };
  [].forEach.call(document.querySelectorAll('[data-nav]'),function(a){
    var c=PORTFOLIO[a.dataset.nav];
    if(!c.href)return;
    a.href=c.href;a.hidden=false;
    var t=a.querySelector('[data-title]');if(t)t.textContent=c.title;
    if(a.closest('#pager'))$('pager').hidden=false;
  });
  var links=[].slice.call(document.querySelectorAll('#toc a'));
  var secs=links.map(function(a){return $(a.hash.slice(1))});
  var cur=-1;
  function onScroll(){
    var h=document.documentElement.scrollHeight-innerHeight;
    $('prog').style.width=(h>0?scrollY/h*100:0)+'%';
    $('toTop').classList.toggle('off',scrollY<innerHeight);
    var n=-1;
    secs.forEach(function(s,i){if(s.getBoundingClientRect().top<innerHeight*.4)n=i});
    if(n===cur)return;
    cur=n;
    links.forEach(function(a,i){a.setAttribute('aria-current',i===n?'true':'false')});
    if(n>=0){var nav=$('toc'),a=links[n];nav.scrollLeft=a.offsetLeft-nav.offsetLeft-nav.clientWidth/2+a.offsetWidth/2}
  }
  addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',onScroll);onScroll();

  $('load').addEventListener('click',function(){
    var f=document.createElement('iframe');
    f.title='Figma Prototype';f.allowFullscreen=true;
    f.src='https://embed.figma.com/proto/xqBQmoJsfIgLdX9V1qCLr9/?page-id=43%3A2&node-id=43-3&starting-point-node-id=43%3A3&scaling=scale-down-width&embed-host=share';
    $('player').replaceChildren(f);
  });

  if('IntersectionObserver' in window){
    document.documentElement.classList.add('js');
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});
    [].forEach.call(document.querySelectorAll('.rv'),function(el){io.observe(el)});
  }
})();
