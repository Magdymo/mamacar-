
document.addEventListener('DOMContentLoaded', ()=>{
  const form=document.getElementById('cycleForm'); if(!form) return;
  const resetBtn=document.getElementById('cycleReset');
  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    showError('cycleError','');
    const lmpStr=document.getElementById('lmp').value;
    const cycleLen=parseInt(document.getElementById('cycleLen').value,10);
    const periodLen=parseInt(document.getElementById('periodLen').value,10);
    const regularity=document.getElementById('regularity').value;
    const lmp=parseDateOnly(lmpStr);
    const today=todayUTC();
    if(!lmp){ showError('cycleError', t('err_invalid_date')); return; }
    if(lmp>today){ showError('cycleError', t('err_future')); return; }
    if(!cycleLen || cycleLen<21 || cycleLen>45){ showError('cycleError', t('err_range')); return; }
    if(!periodLen || periodLen<1 || periodLen>10){ showError('cycleError', t('err_range')); return; }
    const nextPeriod=addDaysUTC(lmp, cycleLen);
    const ovulation=addDaysUTC(nextPeriod, -14);
    const fertileStart=addDaysUTC(ovulation, -5);
    const fertileEnd=ovulation;
    const daysLeft=diffDaysUTC(today, nextPeriod);
    document.getElementById('resNext').textContent=formatDateUTC(nextPeriod);
    document.getElementById('resOvul').textContent=formatDateUTC(ovulation);
    document.getElementById('resFertile').textContent=formatDateUTC(fertileStart)+' — '+formatDateUTC(fertileEnd);
    document.getElementById('resDays').textContent= daysLeft>=0 ? (currentLang==='ar'? daysLeft+' يوم' : daysLeft+' days') : (currentLang==='ar'?'بدأت / مرت':'Passed');
    document.getElementById('cycleResults').style.display='grid';
    const irregular = regularity==='irregular' || regularity==='sometimes';
    const note=document.getElementById('cycleNote');
    if(irregular){ note.textContent=t('irregular_note'); note.style.display='block'; } else { note.style.display='none'; }
    document.getElementById('cycleContra').style.display='block';
    const data=buildCalendarData(lmp, periodLen, ovulation, fertileStart, fertileEnd, nextPeriod);
    renderCalendar('cycleCalendar', data, nextPeriod);
    showToast(t('calc_done'));
  });
  if(resetBtn) resetBtn.addEventListener('click', ()=>{
    form.reset(); document.getElementById('cycleResults').style.display='none';
    document.getElementById('cycleNote').style.display='none'; document.getElementById('cycleContra').style.display='none';
    document.getElementById('cycleCalendar').innerHTML='<p class="hint">'+(currentLang==='ar'?'أدخلي بياناتك لعرض التقويم.':'Enter data to see the calendar.')+'</p>';
    showError('cycleError','');
  });
});
