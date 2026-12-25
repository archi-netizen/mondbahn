(function(){
  var root=document.documentElement;
  function store(k,v){try{localStorage.setItem(k,v)}catch(e){}}
  function setLang(l){root.dataset.lang=l;root.lang=l;store('mb-lang',l);
    document.querySelectorAll('[data-set-lang]').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.setLang===l)});
    syncMeta();}
  document.querySelectorAll('[data-set-lang]').forEach(function(b){b.addEventListener('click',function(){setLang(b.dataset.setLang)})});
  var tb=document.getElementById('themeBtn');
  function setTheme(t){root.dataset.theme=t;store('mb-theme',t);tb.setAttribute('aria-pressed',t==='light');
    document.querySelector('meta[name=theme-color]').content=t==='light'?'#FFFDF1':'#00161D';}
  tb.addEventListener('click',function(){setTheme(root.dataset.theme==='dark'?'light':'dark')});
  setTheme(root.dataset.theme||'dark');
  var stage=document.getElementById('stage'),sm=document.getElementById('stageMeta'),cur=null;
  function syncMeta(){if(!cur)return;sm.firstElementChild.textContent=cur.dataset[root.dataset.lang==='de'?'de':'en'];}
  function tune(b){cur=b;var h=stage.querySelector('.h'),t=stage.querySelector('.t');
    h.setAttribute('stroke',b.dataset.h);t.setAttribute('stroke',b.dataset.t);stage.style.background=b.dataset.bg;
    sm.lastElementChild.textContent=b.dataset.hex;
    document.querySelectorAll('.tune').forEach(function(x){x.setAttribute('aria-pressed',x===b)});syncMeta();}
  document.querySelectorAll('.tune').forEach(function(b){b.addEventListener('click',function(){tune(b)})});
  tune(document.querySelector('.tune'));
  setLang(root.dataset.lang||'en');
})();
