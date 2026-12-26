/* Wireframe before/after compare + image zoom viewer */
(function(){
  var $=function(id){return document.getElementById(id)};
  var range=document.querySelector('#compare input');
  function show(){$('compare').style.setProperty('--p',range.value+'%')}
  range.addEventListener('input',show);
  // 手指其實是要捲頁時（瀏覽器接手手勢），還原原本的比較位置
  var before=range.value;
  range.addEventListener('pointerdown',function(){before=range.value});
  range.addEventListener('pointercancel',function(){range.value=before;show()});

  var dlg=$('viewer'),vimg=$('vimg'),vbody=$('vbody'),vsize=$('vsize');
  function size(actual){vbody.classList.toggle('actual',actual);vsize.textContent=actual?'符合視窗':'原始大小'}
  [].forEach.call(document.querySelectorAll('[data-zoom]'),function(b){
    b.addEventListener('click',function(){
      var img=b.querySelector('img');
      vimg.src=b.dataset.src||img.getAttribute('src');vimg.alt=img.alt;
      $('vtitle').textContent=b.dataset.zoom;size(false);dlg.showModal();vbody.scrollTo(0,0);
    });
  });
  vsize.addEventListener('click',function(){size(!vbody.classList.contains('actual'))});
  $('vclose').addEventListener('click',function(){dlg.close()});
  dlg.addEventListener('click',function(e){if(e.target===dlg)dlg.close()});
})();
