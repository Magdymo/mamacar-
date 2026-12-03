
let calState = { year:null, month:null, data:null };
function buildCalendarData(periodStart, periodDuration, ovulation, fertileStart, fertileEnd, nextPeriod){
  return { periodStart, periodDuration, ovulation, fertileStart, fertileEnd, nextPeriod };
}
function renderCalendar(containerId, data, focusDate){
  const container=document.getElementById(containerId); if(!container) return;
  calState.data=data;
  const focus = focusDate || data.nextPeriod || data.ovulation || todayUTC();
  const year = focus.getUTCFullYear(); const month = focus.getUTCMonth();
  calState.year=year; calState.month=month;
  renderCalendarMonth(container, year, month, data);
  window.renderCalendarIfNeeded = ()=>{ if(calState.data) renderCalendar(containerId, calState.data, new Date(Date.UTC(calState.year, calState.month, 1))); };
}
function renderCalendarMonth(container, year, month, data){
  const monthNames = t('month_names'); const dow = t('dow');
  let html = '<div class="cal-head"><button type="button" id="calPrev" aria-label="Previous month">‹</button><strong>'+monthNames[month]+' '+year+'</strong><button type="button" id="calNext" aria-label="Next month">›</button></div>';
  html += '<div class="cal-grid">';
  dow.forEach(d=>{ html+='<div class="dow">'+d+'</div>'; });
  const first = new Date(Date.UTC(year, month, 1));
  const startDow = first.getUTCDay(); // 0 Sun
  const daysInMonth = new Date(Date.UTC(year, month+1, 0)).getUTCDate();
  for(let i=0;i<startDow;i++) html+='<div></div>';
  const today=todayUTC();
  const fmt = d=> d.toISOString().slice(0,10);
  const inRange = (d, a,b)=> d && a && b && d>=a && d<=b;
  for(let day=1; day<=daysInMonth; day++){
    const dt=new Date(Date.UTC(year, month, day)); const key=fmt(dt);
    let cls='cal-day'; let label='';
    if(dt.getTime()===today.getTime()) cls+=' today';
    // period days: periodStart .. periodStart+duration-1
    if(data.periodStart && inRange(dt, data.periodStart, addDaysUTC(data.periodStart, (data.periodDuration||5)-1))){ cls+=' is-period'; label=' •'; }
    if(data.nextPeriod && inRange(dt, data.nextPeriod, addDaysUTC(data.nextPeriod, (data.periodDuration||5)-1))){ cls+=' is-next-period'; }
    if(data.fertileStart && data.fertileEnd && inRange(dt, data.fertileStart, data.fertileEnd) && !(data.ovulation && dt.getTime()===data.ovulation.getTime())){ cls+=' is-fertile'; }
    if(data.ovulation && dt.getTime()===data.ovulation.getTime()){ cls+=' is-ovulation'; }
    html+='<div class="'+cls+'" title="'+key+'">'+day+'</div>';
  }
  html+='</div>';
  container.innerHTML=html;
  const prev=document.getElementById('calPrev'); const next=document.getElementById('calNext');
  if(prev) prev.onclick=()=>{ const nm=new Date(Date.UTC(year, month-1, 1)); renderCalendarMonth(container, nm.getUTCFullYear(), nm.getUTCMonth(), data); calState.year=nm.getUTCFullYear(); calState.month=nm.getUTCMonth(); };
  if(next) next.onclick=()=>{ const nm=new Date(Date.UTC(year, month+1, 1)); renderCalendarMonth(container, nm.getUTCFullYear(), nm.getUTCMonth(), data); calState.year=nm.getUTCFullYear(); calState.month=nm.getUTCMonth(); };
}
