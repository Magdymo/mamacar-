
const LS_KEYS = { JOURNAL:'mamacare_journal_v1', WEIGHT:'mamacare_weight_history_v1', SETTINGS:'mamacare_settings_v1' };
function safeGet(key){ try{ const v=localStorage.getItem(key); return v?JSON.parse(v):null; }catch(e){ return null; } }
function safeSet(key, val){ try{ localStorage.setItem(key, JSON.stringify(val)); return true; }catch(e){ return false; } }
function getJournal(){ return safeGet(LS_KEYS.JOURNAL) || []; }
function addJournalNote(text){
  const list=getJournal(); const entry={id:Date.now(), date:new Date().toISOString().slice(0,10), text:text.trim(), type:'note'};
  list.unshift(entry); safeSet(LS_KEYS.JOURNAL, list); return list;
}
function getWeightHistory(){ return safeGet(LS_KEYS.WEIGHT) || []; }
function addWeightEntry(weightKg, week){
  const list=getWeightHistory(); const entry={id:Date.now(), date:new Date().toISOString().slice(0,10), weight:Number(weightKg), week: week?Number(week):null};
  list.push(entry); list.sort((a,b)=> a.date.localeCompare(b.date)); safeSet(LS_KEYS.WEIGHT, list); return list;
}
function deleteAllLocalData(){
  try{
    Object.values(LS_KEYS).forEach(k=> localStorage.removeItem(k));
    // keep language preference? Spec says delete-all-data controls - we delete health records, keep lang? Delete health only, but also offer full clear: we remove journal+weight, keep lang.
    // For explicit delete-all, also clear journal/weight only - language is preference, not health data.
    return true;
  }catch(e){ return false; }
}
function exportAllData(){
  return { exportedAt:new Date().toISOString(), app:'MamaCare', version:1, journal:getJournal(), weightHistory:getWeightHistory(), note:'Local-only export. No data was sent to any server.' };
}
function renderJournal(containerId, emptyId){
  const el=document.getElementById(containerId); if(!el) return;
  const list=getJournal(); el.innerHTML='';
  if(!list.length){ const p=document.createElement('p'); p.textContent=t('empty_journal'); p.className='hint'; el.appendChild(p); return; }
  list.forEach(item=>{
    const div=document.createElement('div'); div.style.cssText='border-bottom:1px solid #EDE3E6;padding:10px 0';
    const d=document.createElement('small'); d.textContent=item.date; d.style.color='#7A6B77';
    const txt=document.createElement('div'); txt.textContent=item.text; txt.style.whiteSpace='pre-wrap';
    div.appendChild(d); div.appendChild(txt); el.appendChild(div);
  });
}
function renderWeightHistory(containerId, chartId){
  const el=document.getElementById(containerId); if(!el) return;
  const list=getWeightHistory(); el.innerHTML='';
  if(!list.length){ const p=document.createElement('p'); p.textContent=t('empty_weight'); p.className='hint'; el.appendChild(p); }
  else{
    list.slice().reverse().forEach(item=>{
      const div=document.createElement('div'); div.style.cssText='display:flex;justify-content:space-between;padding:8px 0;border-bottom:1px dashed #EEE;font-size:14px';
      div.innerHTML='<span>'+item.date+(item.week!=null?' • '+(currentLang==='ar'?'أسبوع ':'Week ')+item.week:'')+'</span><strong>'+item.weight+' kg</strong>';
      el.appendChild(div);
    });
  }
  const chart=document.getElementById(chartId); if(chart){
    chart.innerHTML='';
    if(list.length){
      const max=Math.max(...list.map(x=>x.weight)); const min=Math.min(...list.map(x=>x.weight)); const range=Math.max(1, max-min);
      list.forEach(item=>{
        const bar=document.createElement('div'); const h=20+((item.weight-min)/range)*80; bar.style.height=h+'%';
        const lab=document.createElement('span'); lab.textContent=item.weight; bar.appendChild(lab); chart.appendChild(bar);
      });
    }
  }
}
