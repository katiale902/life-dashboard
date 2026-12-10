import { planDay } from './autoplan.mjs';
const minutes = value => {
  if(typeof value !== 'string' || !/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(value)) return null;
  const [h,m]=value.split(':').map(Number); return h*60+m;
};
export function proposeAgenda({date,start,end,budget,tasks=[],events=[]}){
  const eligible=tasks.filter(t=>!t.done&&(!t.date||t.date<=date));
  const commitments=[];
  const blocked=reason=>({scheduled:[],commitments,unscheduled:eligible.map(t=>({...t,reason})),warning:reason});
  const finish=minutes(end);
  for(const event of events.filter(e=>e.date===date)){
    const s=minutes(event.time),d=event.duration;
    if(s===null||!Number.isInteger(d)||d<1||s+d>1440) return blocked('An appointment has an unknown or invalid time or duration. Review it before planning.');
    commitments.push({...event,start:s,end:s+d});
  }
  if(finish===null||finish<=start) return blocked('No remaining planning window. Choose a later finish time.');
  const sorted=commitments.slice().sort((a,b)=>a.start-b.start);
  if(sorted.some((c,i)=>i>0&&sorted.slice(0,i).some(p=>p.end>c.start))) return blocked('Appointments overlap. Review your commitments before planning.');
  return planDay({start,end:finish,budget,commitments,tasks:eligible,buffer:10});
}
