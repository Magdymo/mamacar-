
// Date-only helpers - avoid timezone off-by-one by using UTC midnight
function parseDateOnly(str){
  if(!str) return null;
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(str);
  if(!m) return null;
  const y=+m[1], mo=+m[2]-1, d=+m[3];
  const dt = new Date(Date.UTC(y, mo, d));
  if(dt.getUTCFullYear()!==y || dt.getUTCMonth()!==mo || dt.getUTCDate()!==d) return null;
  return dt;
}
function addDaysUTC(date, days){ const c=new Date(date.getTime()); c.setUTCDate(c.getUTCDate()+days); return c; }
function diffDaysUTC(a,b){ return Math.round((b.getTime()-a.getTime())/86400000); }
function todayUTC(){ const n=new Date(); return new Date(Date.UTC(n.getUTCFullYear(), n.getUTCMonth(), n.getUTCDate())); }
function formatDateUTC(date){
  if(!date) return '';
  const y=date.getUTCFullYear(), m=String(date.getUTCMonth()+1).padStart(2,'0'), d=String(date.getUTCDate()).padStart(2,'0');
  try{
    const locale = currentLang==='ar' ? 'ar-EG' : 'en-GB';
    // Use UTC to avoid shift
    return new Intl.DateTimeFormat(locale, {year:'numeric', month:'long', day:'numeric', timeZone:'UTC'}).format(date);
  }catch(e){ return y+'-'+m+'-'+d; }
}
function formatShort(date){ if(!date) return ''; return date.toISOString().slice(0,10); }
function showToast(msg){ const el=document.getElementById('toast'); if(!el) return; el.textContent=msg; el.classList.add('show'); setTimeout(()=>el.classList.remove('show'), 2800); }
function showError(id, msg){ const el=document.getElementById(id); if(!el) return; if(msg){ el.textContent=msg; el.classList.add('show'); } else { el.classList.remove('show'); } }
function setActiveNav(){ const path=(location.pathname.split('/').pop()||'index.html'); document.querySelectorAll('nav.main a, .bottom-nav a').forEach(a=>{ const href=a.getAttribute('href'); if(href===path || (path==='' && href==='index.html')) a.classList.add('active'); }); }
document.addEventListener('DOMContentLoaded', ()=>{
  // init lang from storage
  try{ const saved=localStorage.getItem('mamacare_lang'); if(saved) currentLang=saved; }catch(e){}
  document.documentElement.lang = currentLang==='ar'?'ar':'en';
  document.documentElement.dir = currentLang==='ar'?'rtl':'ltr';
  applyTranslations(); updateMetaLang();
  document.querySelectorAll('.lang-switch button').forEach(b=>{
    b.classList.toggle('active', b.dataset.lang===currentLang);
    b.addEventListener('click', ()=> setLang(b.dataset.lang));
  });
  setActiveNav();
  // service worker
  if('serviceWorker' in navigator){
    // Use relative path so it works under subpath
    const swPath = 'service-worker.js';
    navigator.serviceWorker.register(swPath).catch(()=>{});
  }
});
function exportJSONFile(filename, data){
  const blob = new Blob([JSON.stringify(data, null, 2)], {type:'application/json'});
  const url = URL.createObjectURL(blob);
  const a=document.createElement('a'); a.href=url; a.download=filename; document.body.appendChild(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(url), 1000);
}
function getTrimester(weeks){
  if(weeks < 14) return t('trimester1');
  if(weeks < 28) return t('trimester2');
  return t('trimester3');
}
function calcBMI(weightKg, heightCm){
  const hM = heightCm/100;
  if(!hM) return 0;
  return weightKg/(hM*hM);
}
function bmiCategory(bmi){
  if(bmi < 18.5) return t('bmi_under');
  if(bmi < 25) return t('bmi_normal');
  if(bmi < 30) return t('bmi_over');
  return t('bmi_obese');
}
