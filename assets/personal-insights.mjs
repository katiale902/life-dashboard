// Pure local calculations; no inference service or external data.
export function splitCapture(text){
  return String(text).split(/\r?\n/).map(s=>s.replace(/^\s*(?:[-*•]|\d+[.)])\s+/,'').trim()).filter(Boolean);
}
export function goalProgress(goal,tasks){
  const linked=tasks.filter(t=>t.goalId===goal.id);
  const completed=linked.filter(t=>t.done).length;
  return {linked:linked.length,completed,percent:linked.length?Math.round(completed/linked.length*100):Math.max(0,Math.min(100,Math.round(Number(goal.progress)||0)))};
}
export function weeklyReview(state,dates){
  const days=dates.map(date=>{
    const done=state.tasks.filter(t=>t.done&&t.completedOn===date);
    const energy=state.energyLog?.[date];
    return {date,completed:done.length,estimatedMinutes:done.reduce((sum,t)=>sum+(Number.isFinite(t.time)&&t.time>0?t.time:0),0),energy:Number.isInteger(energy)&&energy>=1&&energy<=10?energy:null};
  });
  const recorded=days.filter(d=>d.energy!==null);
  return {days,completed:days.reduce((s,d)=>s+d.completed,0),estimatedMinutes:days.reduce((s,d)=>s+d.estimatedMinutes,0),recordedDays:recorded.length,averageEnergy:recorded.length?recorded.reduce((s,d)=>s+d.energy,0)/recorded.length:null};
}
