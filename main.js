/* =============================
   Brand: automatska zamjena imena
============================= */
(function brandAutoSwap(){
  const el = document.getElementById('brandText');
  if(!el) return;
  const A = el.dataset.brandA || el.textContent.trim();
  const B = el.dataset.brandB || A;
  let which = 0;
  setInterval(() => {
    el.classList.add('fade-out');
    setTimeout(() => {
      which = 1 - which;
      el.textContent = which ? B : A;
      el.classList.remove('fade-out');
      el.classList.add('fade-in');
      setTimeout(()=>el.classList.remove('fade-in'), 180);
    }, 180);
  }, 5000);
})();

/* =============================
   Dropdowni (Usluge/Kontakt/Jezik)
============================= */
(function dropdowns(){
  const all = document.querySelectorAll('.nav-dd');

  function closeAll(except=null){
    all.forEach(dd => {
      if(dd !== except){
        dd.classList.remove('open');
        const btn = dd.querySelector('.dd-btn');
        if(btn) btn.setAttribute('aria-expanded','false');
      }
    });
  }

  all.forEach(dd => {
    const btn = dd.querySelector('.dd-btn');
    if(!btn) return;
    btn.addEventListener('click', (e)=>{
      e.stopPropagation();
      const open = dd.classList.contains('open');
      closeAll(dd);
      dd.classList.toggle('open', !open);
      btn.setAttribute('aria-expanded', String(!open));
    });
  });

  document.addEventListener('click', ()=>closeAll());
  document.addEventListener('keydown', (e)=>{ if(e.key === 'Escape') closeAll(); });

  // Jezik: label (flag + code) + localStorage
  const langBox = document.getElementById('navLang');
  if(langBox){
    const codeLabel = document.getElementById('langCode');
    const btnFlag = langBox.querySelector('.dd-btn .flag-emoji');
    const items = langBox.querySelectorAll('.lang-item');

    try{
      const saved = JSON.parse(localStorage.getItem('site_lang_obj') || 'null');
      if(saved && codeLabel && btnFlag){
        codeLabel.textContent = saved.code;
        btnFlag.textContent   = saved.flag;
        document.documentElement.lang = saved.lang || 'hr';
      }
    }catch{}

    items.forEach(it=>{
      it.addEventListener('click', (e)=>{
        e.preventDefault();
        const code = it.dataset.code || 'HR';
        const flag = it.dataset.flag || '🇭🇷';
        const lang = it.dataset.lang || 'hr';
        if(codeLabel) codeLabel.textContent = code;
        if(btnFlag)   btnFlag.textContent   = flag;
        document.documentElement.lang = lang;
        localStorage.setItem('site_lang_obj', JSON.stringify({code, flag, lang}));
        closeAll();
      });
    });
  }
})();

/* =============================
   Tema (dark / light) — default LIGHT
============================= */
(function themeToggle(){
  const body = document.body;
  const key  = 'site_theme';
  const btn  = document.getElementById('themeToggle');

  const saved = localStorage.getItem(key);
  if(saved === 'dark'){
    body.classList.remove('theme-light');
    body.classList.add('theme-dark');
  } else {
    body.classList.add('theme-light');
    body.classList.remove('theme-dark');
  }

  const applyAria = ()=> {
    const isLight = body.classList.contains('theme-light');
    btn && btn.setAttribute('aria-pressed', String(isLight));
  };
  applyAria();

  btn && btn.addEventListener('click', ()=>{
    const isLight = body.classList.toggle('theme-light');
    body.classList.toggle('theme-dark', !isLight);
    localStorage.setItem(key, isLight ? 'light' : 'dark');
    applyAria();
  });
})();

/* =========================================
   NEWSBANNER — ADDON (memorija 7 dana)
========================================= */
(function(){
  const bar = document.getElementById('tlNews');
  if(!bar) return;

  const KEY = 'tl_news_hide_until';
  const closeBtn = document.getElementById('tlNewsClose');

  try{
    const until = parseInt(localStorage.getItem(KEY) || '0', 10);
    if(until > Date.now()){
      bar.style.display = 'none';
    }else{
      document.body.classList.add('tl-has-news');
    }
  }catch{
    document.body.classList.add('tl-has-news');
  }

  closeBtn && closeBtn.addEventListener('click', ()=>{
    bar.style.display = 'none';
    document.body.classList.remove('tl-has-news');
    try{
      localStorage.setItem(KEY, String(Date.now() + 7*24*60*60*1000)); // 7 dana
    }catch{}
  });
})();

/* =========================================
   HERO helpers (scroll i reduced-motion)
========================================= */
(function(){
  const btn = document.getElementById('scrollDown');
  const target = document.getElementById('stats');
  btn && target && btn.addEventListener('click', ()=>{
    target.scrollIntoView({behavior:'smooth', block:'start'});
  });

  // pauziraj video ako korisnik preferira smanjene animacije
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  const video = document.getElementById('heroVideo');
  if(video && mq.matches){
    video.removeAttribute('autoplay');
    try{ video.pause(); }catch{}
  }
})();