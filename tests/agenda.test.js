const {test}=require('node:test');
const assert=require('node:assert/strict');
const mod=import('../assets/agenda.mjs');
const base={date:'2026-01-01',start:540,end:'12:00',budget:60,tasks:[{id:'a',name:'Example action',time:25}]};
test('due incomplete tasks around appointments',async()=>{const {proposeAgenda}=await mod;const p=proposeAgenda({...base,tasks:[...base.tasks,{id:'b',date:'2026-01-02',time:10},{id:'c',done:true,time:10}],events:[{date:base.date,time:'09:00',duration:30}]});assert.equal(p.scheduled.length,1);assert.equal(p.scheduled[0].start,570)});
test('unknown duration blocks scheduling',async()=>{const {proposeAgenda}=await mod;assert.equal(proposeAgenda({...base,events:[{date:base.date,time:'09:00'}]}).scheduled.length,0)});
test('overlap and expired window block scheduling',async()=>{const {proposeAgenda}=await mod;assert.ok(proposeAgenda({...base,start:800}).warning);assert.ok(proposeAgenda({...base,events:[{date:base.date,time:'09:00',duration:60},{date:base.date,time:'09:30',duration:20}]}).warning)});
test('zero budget preserves tasks',async()=>{const {proposeAgenda}=await mod;const p=proposeAgenda({...base,budget:0});assert.equal(p.scheduled.length,0);assert.equal(p.unscheduled.length,1)});
