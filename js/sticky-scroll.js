/* 04 Design Highlights: shared stage, left/right synced switching */
(function(){
  var $=function(id){return document.getElementById(id)};
// 04 Design Highlights：共用展示舞台。條件允許時釘住並依捲動進度切換；否則維持一般直式排列。
  (function(){
    var sec=$('highlights'),track=$('track'),pin=$('pin'),story=$('story');
    var frames=[].slice.call(track.querySelectorAll('.frame')),
        copies=[].slice.call(track.querySelectorAll('.hl-copy')),
        chips=[].slice.call($('snav').querySelectorAll('button')),
        N=frames.length,cur=-1,on=false,step=0,ticking=false;
    track.style.setProperty('--n',N);
    track.style.setProperty('--step','max(240px,34svh)');
    var mq=matchMedia('(min-width:1100px) and (min-height:560px) and (prefers-reduced-motion:no-preference)');
    function fits(){
      // 固定區域不可超出畫面：左欄說明（含導覽）需放得進舞台高度
      var h=pin.clientHeight-24,max=0,nav=$('snav').offsetHeight+22;
      copies.forEach(function(c){var o=c.style.cssText;c.style.cssText='visibility:hidden;opacity:0';max=Math.max(max,c.scrollHeight);c.style.cssText=o});
      return max+nav<=h;
    }
    function set(i){
      if(i===cur)return;cur=i;
      var hl=+frames[i].dataset.hl;
      pin.dataset.hl=hl;
      frames.forEach(function(f,k){f.classList.toggle('on',k===i);f.classList.toggle('past',k<i)});
      copies.forEach(function(c){c.classList.toggle('on',+c.dataset.hl===hl)});
      chips.forEach(function(b){b.setAttribute('aria-current',+b.dataset.hl===hl?'step':'false')});
      var inHl=frames.filter(function(f){return +f.dataset.hl===hl}),idx=inHl.indexOf(frames[i]);
      [].forEach.call(track.querySelectorAll('.hl-copy.on .subs i'),function(d,k){d.classList.toggle('on',k===idx)});
      [].forEach.call(track.querySelectorAll('.steps4 li'),function(li){li.classList.toggle('cur',hl===3&&+li.dataset.sub===idx)});
    }
    function progress(){
      ticking=false;if(!on)return;
      var total=track.offsetHeight-pin.offsetHeight;if(total<=0)return;
      var p=Math.min(Math.max((56-track.getBoundingClientRect().top)/total,0),.9999);
      set(Math.floor(p*N));
    }
    function enable(){
      if(on)return;on=true;sec.classList.add('pinned');cur=-1;
      if(!fits()){disable();return}
      step=track.offsetHeight-pin.offsetHeight;progress();
    }
    function disable(){
      on=false;sec.classList.remove('pinned');cur=-1;
      frames.forEach(function(f){f.classList.remove('on','past')});copies.forEach(function(c){c.classList.remove('on')});
      [].forEach.call(track.querySelectorAll('.steps4 li'),function(li){li.classList.remove('cur')});
    }
    function evaluate(){mq.matches?(on?(fits()||disable()):enable()):(on&&disable())}
    chips.forEach(function(b){b.addEventListener('click',function(){
      if(!on)return;
      var hl=+b.dataset.hl,i=frames.findIndex(function(f){return +f.dataset.hl===hl});
      var total=track.offsetHeight-pin.offsetHeight;
      scrollTo({top:track.getBoundingClientRect().top+scrollY-56+total*(i+.5)/N});
    })});
    addEventListener('scroll',function(){if(on&&!ticking){ticking=true;requestAnimationFrame(progress)}},{passive:true});
    addEventListener('resize',function(){evaluate();progress()});
    (mq.addEventListener?mq.addEventListener('change',evaluate):mq.addListener(evaluate));
    evaluate();
    // 網頁字型載入後文字高度會變，重新確認左欄放得下
    if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){evaluate();progress()});
  })();
})();
