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
})();
