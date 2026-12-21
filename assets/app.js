(function(){
  var root=document.documentElement;
  function store(k,v){try{localStorage.setItem(k,v)}catch(e){}}
  // language
  function setLang(l){root.dataset.lang=l;root.lang=l;store('mb-lang',l);
    document.querySelectorAll('[data-set-lang]').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.setLang===l)});}
  document.querySelectorAll('[data-set-lang]').forEach(function(b){b.addEventListener('click',function(){setLang(b.dataset.setLang)})});
  setLang(root.dataset.lang||'en');
  // theme
  var tb=document.getElementById('themeBtn');
  function setTheme(t){root.dataset.theme=t;store('mb-theme',t);tb.setAttribute('aria-pressed',t==='light');
    document.querySelector('meta[name=theme-color]').content=t==='light'?'#FFFDF1':'#00161D';}
  tb.addEventListener('click',function(){setTheme(root.dataset.theme==='dark'?'light':'dark')});
  setTheme(root.dataset.theme||'dark');
  // countdown
  var target=new Date(document.getElementById('count').dataset.target).getTime();
  function p(n,w){n=String(n);while(n.length<w)n='0'+n;return n}
  function tick(){var d=Math.max(0,target-Date.now()),s=Math.floor(d/1000);
    document.getElementById('cd').textContent=p(Math.floor(s/86400),3);
    document.getElementById('ch').textContent=p(Math.floor(s%86400/3600),2);
    document.getElementById('cm').textContent=p(Math.floor(s%3600/60),2);
    document.getElementById('cs').textContent=p(s%60,2);}
  tick();setInterval(tick,1000);
  // copy email
  var mail=document.getElementById('mail').textContent;
  document.getElementById('copyBtn').addEventListener('click',function(){
    var out=document.getElementById('copied');
    function done(){out.textContent=root.dataset.lang==='de'?'Kopiert':'Copied';setTimeout(function(){out.textContent=''},2000)}
    if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(mail).then(done,function(){out.textContent=mail})}
    else{out.textContent=mail}
  });
  // sketch pad
  var cv=document.getElementById('pad'),ctx=cv.getContext('2d'),guide=true,strokes=[],cur=null;
  function css(v){return getComputedStyle(root).getPropertyValue(v).trim()}
  function size(){var r=cv.getBoundingClientRect(),dpr=window.devicePixelRatio||1;cv.width=r.width*dpr;cv.height=r.height*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);draw()}
  function draw(){var w=cv.clientWidth,h=cv.clientHeight;ctx.clearRect(0,0,w,h);
    if(guide){var r=Math.min(w,h)*.34;ctx.setLineDash([6,8]);ctx.lineWidth=1.5;ctx.strokeStyle=css('--dim');
      ctx.beginPath();ctx.arc(w/2,h*.46,r,0,Math.PI*2);ctx.stroke();
      ctx.beginPath();ctx.moveTo(w/2-r*1.3,h*.46+r+18);ctx.lineTo(w/2+r*1.3,h*.46+r+18);ctx.stroke();ctx.setLineDash([]);}
    ctx.lineWidth=3;ctx.lineCap='round';ctx.lineJoin='round';ctx.strokeStyle=css('--acc');
    strokes.forEach(function(s){ctx.beginPath();s.forEach(function(pt,i){i?ctx.lineTo(pt[0],pt[1]):ctx.moveTo(pt[0],pt[1])});ctx.stroke()});}
  function pos(e){var r=cv.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top]}
  cv.addEventListener('pointerdown',function(e){cv.setPointerCapture(e.pointerId);cur=[pos(e)];strokes.push(cur);draw()});
  cv.addEventListener('pointermove',function(e){if(cur){cur.push(pos(e));draw()}});
  ['pointerup','pointercancel'].forEach(function(n){cv.addEventListener(n,function(){cur=null})});
  document.getElementById('clearBtn').addEventListener('click',function(){strokes=[];draw()});
  var gb=document.getElementById('guideBtn');
  gb.addEventListener('click',function(){guide=!guide;gb.querySelectorAll('span').forEach(function(s){});
    gb.firstChild&&0;draw();gb.dataset.off=!guide;
    gb.innerHTML=guide?'<span lang="en">Hide guide</span><span lang="de">Hilfslinie ausblenden</span>':'<span lang="en">Show guide</span><span lang="de">Hilfslinie einblenden</span>';});
  tb.addEventListener('click',function(){setTimeout(draw,0)});
  window.addEventListener('resize',size);size();
})();
