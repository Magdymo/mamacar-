
function getWeightRange(bmi, isTwins){
  if(!isTwins){
    if(bmi<18.5) return [12.7,18.1];
    if(bmi<25) return [11.3,15.9];
    if(bmi<30) return [6.8,11.3];
    return [5.0,9.1]; // BMI 30-39.9 per spec; for >=40 we still show this range with note that guidance is limited
  } else {
    if(bmi<18.5) return [22.7,28.1];
    if(bmi<25) return [16.8,24.5];
    if(bmi<30) return [14.1,22.7];
    return [11.3,19.1];
  }
}
document.addEventListener('DOMContentLoaded', ()=>{
  const form=document.getElementById('weightForm'); if(!form) return;
  renderWeightHistory('weightHistoryList','weightChart');
  renderJournal('journalList');
  const journalForm=document.getElementById('journalForm');
  if(journalForm){
    journalForm.addEventListener('submit', (e)=>{
      e.preventDefault();
      const txt=document.getElementById('journalNote'); const v=txt.value.trim(); if(!v) return;
      addJournalNote(v); txt.value=''; renderJournal('journalList'); showToast(t('saved'));
    });
  }
  const wForm=document.getElementById('weightEntryForm');
  if(wForm){
    wForm.addEventListener('submit', (e)=>{
      e.preventDefault();
      const w=parseFloat(document.getElementById('weightEntry').value);
      const wk=document.getElementById('weightEntryWeek').value;
      if(!w || w<20 || w>250){ showError('weightError', t('err_range')); return; }
      addWeightEntry(w, wk); renderWeightHistory('weightHistoryList','weightChart'); showToast(t('saved'));
    });
  }
  const exportBtn=document.getElementById('exportBtn'); if(exportBtn) exportBtn.addEventListener('click', ()=>{ exportJSONFile('mamacare-export.json', exportAllData()); showToast(t('saved')); });
  const delBtn=document.getElementById('deleteBtn'); if(delBtn) delBtn.addEventListener('click', ()=>{ if(confirm(currentLang==='ar'?'هل أنت متأكدة من حذف كل البيانات المحلية؟':'Delete all local data?')){ deleteAllLocalData(); renderWeightHistory('weightHistoryList','weightChart'); renderJournal('journalList'); showToast(t('deleted')); } });
  const resetBtn=document.getElementById('weightReset');
  form.addEventListener('submit', (e)=>{
    e.preventDefault(); showError('weightError','');
    const height=parseFloat(document.getElementById('height').value);
    const preW=parseFloat(document.getElementById('preWeight').value);
    const curW=parseFloat(document.getElementById('currWeight').value);
    const week=parseInt(document.getElementById('pregWeek').value||'0',10);
    const type=document.getElementById('pregType').value;
    if(!height || height<100 || height>220){ showError('weightError', t('err_range')); return; }
    if(!preW || preW<25 || preW>200){ showError('weightError', t('err_range')); return; }
    if(!curW || curW<25 || curW>250){ showError('weightError', t('err_range')); return; }
    if(week<0 || week>42){ showError('weightError', t('err_range')); return; }
    const bmi=calcBMI(preW, height);
    const isTwins = type==='twins';
    const range=getWeightRange(bmi, isTwins);
    const actual=curW-preW;
    document.getElementById('resBMI').textContent=bmi.toFixed(1);
    document.getElementById('resBMICat').textContent=bmiCategory(bmi);
    document.getElementById('resRange').textContent=range[0].toFixed(1)+' – '+range[1].toFixed(1)+' kg';
    document.getElementById('resActual').textContent=actual.toFixed(1)+' kg';
    const statusEl=document.getElementById('resStatus');
    statusEl.textContent = currentLang==='ar'
      ? (isTwins?'نطاق التوائم من CDC. ':'نطاق الجنين الواحد من CDC. ')+'هذا نطاق سكاني عام، وليس وصفة فردية. ناقشي وزنك مع مقدم الرعاية.'
      : (isTwins?'CDC twins range. ':'CDC singleton range. ')+'Population guidance, not an individual prescription. Discuss weight with your provider.';
    document.getElementById('weightResults').style.display='grid';
    // bar: show actual vs range
    const bar=document.getElementById('gainBar'); const barLabel=document.getElementById('gainBarLabel');
    if(bar){
      const max=Math.max(range[1], actual, 1); const pct=Math.min(100, Math.max(0, (actual/max)*100));
      bar.style.width=pct+'%'; barLabel.textContent=(currentLang==='ar'?'الزيادة: ':'Gain: ')+actual.toFixed(1)+' kg / '+range[0]+'–'+range[1]+' kg';
    }
    showToast(t('calc_done'));
  });
  if(resetBtn) resetBtn.addEventListener('click', ()=>{ form.reset(); document.getElementById('weightResults').style.display='none'; showError('weightError',''); });
});
