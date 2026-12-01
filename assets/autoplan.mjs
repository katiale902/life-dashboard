// Minutes since local midnight; caller supplies dated commitments and eligible tasks.
export function planDay({start=540,end=1020,commitments=[],tasks=[],budget=60,buffer=10}={}) {
  const valid = n => Number.isInteger(n) && n>=0 && n<=1440;
  if(![start,end,budget,buffer].every(valid)||end<start) throw new Error("Invalid planning window");
  const fixed=commitments.map(c=>{
    if(!valid(c.start)||!valid(c.end)||c.end<=c.start) throw new Error("Invalid commitment");
    return {...c};
  }).sort((a,b)=>a.start-b.start);
  const gaps=[]; let cursor=start;
  for(const c of fixed){
    if(c.end<=start||c.start>=end) continue;
    if(c.start>cursor) gaps.push({start:cursor,end:Math.min(end,c.start)});
    cursor=Math.max(cursor,c.end);
  }
  if(cursor<end) gaps.push({start:cursor,end});
  const scheduled=[],unscheduled=[],seen=new Set(); let remaining=budget;
  const ordered=tasks.filter(t=>!t.done).slice().sort((a,b)=>(a.date||'9999').localeCompare(b.date||'9999')||(Number(b.priority)||0)-(Number(a.priority)||0));
  for(const t of ordered){
    if(typeof t.id!=='string'||seen.has(t.id)) throw new Error("Invalid or duplicate task ID");
    seen.add(t.id);
    const duration=t.time==null?25:Math.ceil(t.time);
    if(!Number.isFinite(duration)||duration<=0||duration>1440){unscheduled.push({...t,reason:"Invalid duration"});continue;}
    const gap=gaps.find(g=>g.end-g.start>=duration);
    if(!gap||duration>remaining){unscheduled.push({...t,reason:"Insufficient time"});continue;}
    scheduled.push({...t,start:gap.start,end:gap.start+duration,estimatedDuration:t.time==null});
    gap.start+=duration+buffer; remaining-=duration;
  }
  return {scheduled,unscheduled,commitments:fixed,remaining};
}
