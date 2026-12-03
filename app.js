(function(){
 const $=id=>document.getElementById(id);
 const langBtn=$('langToggle'), menu=$('menuToggle'), nav=document.querySelector('.main-nav');
 function setLang(lang){
  const dict=window.MC_I18N && window.MC_I18N[lang]; if(!dict)return;
  document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';
  document.querySelectorAll('[data-i18n]').forEach(el=>{const k=el.dataset.i18n;if(dict[k])el.textContent=dict[k]});
  if(langBtn)langBtn.textContent=lang==='ar'?'English':'العربية';
  try{localStorage.setItem('mam acare-language',lang)}catch(e){}
 }
 const saved=(()=>{try{return localStorage.getItem('mam acare-language')}catch(e){return null}})();
 if(saved==='en')setLang('en');
 if(langBtn)langBtn.addEventListener('click',()=>setLang(document.documentElement.lang==='ar'?'en':'ar'));
 if(menu&&nav)menu.addEventListener('click',()=>nav.classList.toggle('open'));
 const year=$('year');if(year)year.textContent=new Date().getFullYear();
 window.MC={setLang,fmtDate(d){return new Intl.DateTimeFormat(document.documentElement.lang==='ar'?'ar-EG':'en-GB',{day:'numeric',month:'long',year:'numeric'}).format(d)},dateOnly(s){const [y,m,d]=s.split('-').map(Number);return new Date(Date.UTC(y,m-1,d))},addDays(d,n){const x=new Date(d);x.setUTCDate(x.getUTCDate()+n);return x},diffDays(a,b){return Math.round((b-a)/86400000)},iso(d){return d.toISOString().slice(0,10)},validDate(d){return d instanceof Date&&!isNaN(d)&&d<=new Date(Date.now()+86400000)}};
 if('serviceWorker' in navigator && location.protocol.startsWith('http'))window.addEventListener('load',()=>navigator.serviceWorker.register('./service-worker.js').catch(()=>{}));
})();