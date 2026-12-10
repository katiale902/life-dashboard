const DAY=86400000;
function dayNumber(value){
  if(typeof value!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(value))return NaN;
  const ms=Date.parse(value+'T00:00:00Z');
  return Number.isFinite(ms)&&new Date(ms).toISOString().slice(0,10)===value?ms/DAY:NaN;
}
const iso=n=>new Date(n*DAY).toISOString().slice(0,10);
const interval=repeat=>repeat==='daily'?1:repeat==='weekly'?7:0;
export function nextOccurrence(due,today,repeat){
  const step=interval(repeat), start=dayNumber(due), now=dayNumber(today);
  if(!step||!Number.isFinite(start)||!Number.isFinite(now))return null;
  return iso(start+step*Math.max(1,Math.floor((now-start)/step)+1));
}
export function eventsForDay(events,date){
  const day=dayNumber(date);
  if(!Number.isFinite(day))return [];
  return events.filter(event=>{const start=dayNumber(event.date),step=interval(event.repeat);return day===start||(step>0&&day>start&&(day-start)%step===0);}).map(event=>({...event,date}));
}
