
document.addEventListener('DOMContentLoaded', ()=>{
  const form=document.getElementById('pregForm'); if(!form) return;
  const resetBtn=document.getElementById('pregReset');
  form.addEventListener('submit', (e)=>{
    e.preventDefault(); showError('pregError','');
    const lmpStr=document.getElementById('pregLmp').value;
    const cycleLen=parseInt(document.getElementById('pregCycleLen').value||'28',10);
    const dueStr=document.getElementById('pregDue').value;
    const useDue=document.getElementById('useDue')?.checked;
    const today=todayUTC();
    let dueDate=null; let refLmp=null; let isDueBased=false;
    if(useDue && dueStr){
      dueDate=parseDateOnly(dueStr);
      if(!dueDate){ showError('pregError', t('err_invalid_date')); return; }
      // Due date should be in future relative to LMP, but can be past if already delivered? Allow past due if today after due? For dating, allow any valid due date, but warn if due < today - 7? We allow.
      refLmp=addDaysUTC(dueDate, -280);
      isDueBased=true;
    } else {
      if(!lmpStr){ showError('pregError', t('err_required')); return; }
      const lmp=parseDateOnly(lmpStr);
      if(!lmp){ showError('pregError', t('err_invalid_date')); return; }
      if(lmp>today){ showError('pregError', t('err_future')); return; }
      if(cycleLen<21 || cycleLen>45){ showError('pregError', t('err_range')); return; }
      refLmp=lmp;
      dueDate=addDaysUTC(lmp, 280 + (cycleLen-28));
    }
    const elapsed=diffDaysUTC(refLmp, today);
    const weeks=Math.floor(elapsed/7); const days=elapsed%7;
    const daysRemaining=diffDaysUTC(today, dueDate);
    const gestText = elapsed>=0 ? (currentLang==='ar'? weeks+' أسبوع و '+days+' يوم' : weeks+'w '+days+'d') : (currentLang==='ar'?'لم يبدأ الحمل بعد':'Not yet');
    document.getElementById('resGest').textContent=gestText;
    document.getElementById('resDue').textContent=formatDateUTC(dueDate);
    document.getElementById('resTri').textContent= elapsed>=0 ? getTrimester(weeks) : '—';
    document.getElementById('resDaysRem').textContent= currentLang==='ar'? daysRemaining+' يوم' : daysRemaining+' days';
    document.getElementById('resWeek').textContent= elapsed>=0 ? (currentLang==='ar'?'الأسبوع '+ (weeks+1) : 'Week '+(weeks+1)) : '—';
    document.getElementById('pregResults').style.display='grid';
    const note=document.getElementById('pregNote');
    if(note){
      if(isDueBased){ note.textContent = currentLang==='ar' ? 'المرجع الأساسي: موعد الولادة المؤكد من الطبيب. عمر الحمل محسوب من (موعد الولادة − 280 يوم).' : 'Primary reference: clinician-confirmed due date. Gestational age calculated from (due date − 280 days).'; }
      else { note.textContent = currentLang==='ar' ? 'موعد الولادة = آخر دورة + 280 يوم + (طول الدورة − 28). تقدير تقليدي للدورات المنتظمة.' : 'Due date = LMP + 280 days + (cycle length − 28). Conventional estimate for regular cycles.'; }
      note.style.display='block';
    }
    showToast(t('calc_done'));
  });
  if(resetBtn) resetBtn.addEventListener('click', ()=>{ form.reset(); document.getElementById('pregResults').style.display='none'; const n=document.getElementById('pregNote'); if(n) n.style.display='none'; showError('pregError',''); });
  // Also handle due calculator on tools page if present - handled in tools.js
});
