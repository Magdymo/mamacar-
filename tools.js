
document.addEventListener('DOMContentLoaded', ()=>{
  // BMI tool
  const bmiForm=document.getElementById('bmiForm');
  if(bmiForm){
    bmiForm.addEventListener('submit', (e)=>{
      e.preventDefault();
      const w=parseFloat(document.getElementById('bmiWeight').value); const h=parseFloat(document.getElementById('bmiHeight').value);
      if(!w || !h || h<100 || h>220 || w<20 || w>250){ showError('bmiError', t('err_range')); return; }
      showError('bmiError','');
      const bmi=calcBMI(w,h);
      document.getElementById('bmiResult').textContent=bmi.toFixed(1)+' — '+bmiCategory(bmi);
      document.getElementById('bmiResultBox').style.display='block';
    });
    const r=document.getElementById('bmiReset'); if(r) r.addEventListener('click', ()=>{ bmiForm.reset(); document.getElementById('bmiResultBox').style.display='none'; });
  }
  // Weeks to months
  const wmForm=document.getElementById('weeksForm');
  if(wmForm){
    wmForm.addEventListener('submit', (e)=>{
      e.preventDefault();
      const weeks=parseInt(document.getElementById('weeksInput').value,10);
      if(isNaN(weeks) || weeks<0 || weeks>42){ showError('weeksError', t('err_range')); return; }
      showError('weeksError','');
      // Approx: month = floor(weeks / 4.345) + 1, capped 1-9, plus explanation
      let month = Math.floor(weeks / 4.345) + 1; if(weeks===0) month=1; if(month>9) month=9;
      const trimester = getTrimester(weeks);
      document.getElementById('weeksResult').textContent = currentLang==='ar' ? 'الشهر التقريبي: '+month+' • '+trimester : 'Approx month: '+month+' • '+trimester;
      document.getElementById('weeksResultBox').style.display='block';
    });
  }
  // Due date tool (on tools page)
  const dueForm=document.getElementById('dueForm');
  if(dueForm){
    dueForm.addEventListener('submit', (e)=>{
      e.preventDefault();
      const lmpStr=document.getElementById('dueLmp').value; const cycle=parseInt(document.getElementById('dueCycle').value||'28',10);
      const lmp=parseDateOnly(lmpStr); if(!lmp){ showError('dueError', t('err_invalid_date')); return; }
      if(lmp>todayUTC()){ showError('dueError', t('err_future')); return; }
      showError('dueError','');
      const due=addDaysUTC(lmp, 280+(cycle-28));
      document.getElementById('dueResult').textContent=formatDateUTC(due);
      document.getElementById('dueResultBox').style.display='block';
    });
  }
  // Contraction timer
  let timerInterval=null; let startTime=null; let lastEnd=null; let history=[];
  const timerDisplay=document.getElementById('timerDisplay');
  const startBtn=document.getElementById('contractionStart'); const stopBtn=document.getElementById('contractionStop'); const clearBtn=document.getElementById('contractionClear');
  function fmtElapsed(ms){ const s=Math.floor(ms/1000); const m=Math.floor(s/60); const sec=s%60; return String(m).padStart(2,'0')+':'+String(sec).padStart(2,'0'); }
  function renderContractions(){
    const list=document.getElementById('contractionList'); if(!list) return; list.innerHTML='';
    if(!history.length){ list.innerHTML='<p class="hint">'+(currentLang==='ar'?'لا يوجد سجل بعد.':'No records yet.')+'</p>'; return; }
    history.slice().reverse().forEach((h,i)=>{
      const div=document.createElement('div'); div.style.cssText='display:flex;justify-content:space-between;padding:8px 0;border-bottom:1px dashed #EEE;font-size:14px';
      div.innerHTML='<span>#'+(history.length - i)+' • '+new Date(h.start).toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'})+'</span><span>'+fmtElapsed(h.durationMs)+' • '+(h.intervalMs!=null? (currentLang==='ar'?'الفاصل ':'Interval ')+fmtElapsed(h.intervalMs) : (currentLang==='ar'?'أول انقباضة':'First'))+'</span>';
      list.appendChild(div);
    });
  }
  if(startBtn && timerDisplay){
    startBtn.addEventListener('click', ()=>{
      if(startTime) return;
      startTime=Date.now(); timerDisplay.textContent='00:00';
      timerInterval=setInterval(()=>{ timerDisplay.textContent=fmtElapsed(Date.now()-startTime); }, 500);
      startBtn.disabled=true; if(stopBtn) stopBtn.disabled=false;
    });
    if(stopBtn) stopBtn.addEventListener('click', ()=>{
      if(!startTime) return;
      clearInterval(timerInterval); const end=Date.now(); const dur=end-startTime;
      const interval = lastEnd ? (startTime - lastEnd) : null;
      history.push({start:startTime, end:end, durationMs:dur, intervalMs:interval});
      lastEnd=end; startTime=null; timerDisplay.textContent=fmtElapsed(dur);
      startBtn.disabled=false; stopBtn.disabled=true; renderContractions();
    });
    if(clearBtn) clearBtn.addEventListener('click', ()=>{ history=[]; lastEnd=null; if(timerInterval) clearInterval(timerInterval); startTime=null; timerDisplay.textContent='00:00'; if(startBtn) startBtn.disabled=false; if(stopBtn) stopBtn.disabled=true; renderContractions(); });
    renderContractions();
  }
  // Export / delete on tools page if present
  const ex=document.getElementById('exportBtnTools'); if(ex) ex.addEventListener('click', ()=> exportJSONFile('mamacare-export.json', exportAllData()));
  const del=document.getElementById('deleteBtnTools'); if(del) del.addEventListener('click', ()=>{ if(confirm(currentLang==='ar'?'هل أنت متأكدة من حذف كل البيانات المحلية؟':'Delete all local data?')){ deleteAllLocalData(); showToast(t('deleted')); } });
});
