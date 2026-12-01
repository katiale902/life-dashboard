const {test}=require('node:test');
const assert=require('node:assert/strict');
const engine=import('../assets/autoplan.mjs');
test('fixed appointments are protected',async()=>{const {planDay}=await engine;const p=planDay({start:540,end:720,commitments:[{start:560,end:600}],tasks:[{id:'a',time:30}],budget:60});assert.equal(p.scheduled[0].start,600);});
test('zero budget preserves unscheduled tasks',async()=>{const {planDay}=await engine;const p=planDay({budget:0,tasks:[{id:'a',time:10}]});assert.equal(p.scheduled.length,0);assert.equal(p.unscheduled.length,1);});
test('buffer and deadline order',async()=>{const {planDay}=await engine;const p=planDay({tasks:[{id:'b',time:20,date:'2026-12-02'},{id:'a',time:20,date:'2026-12-01'}],buffer:10});assert.equal(p.scheduled[0].id,'a');assert.equal(p.scheduled[1].start-p.scheduled[0].end,10);});
test('overlapping appointments leave no false gap',async()=>{const {planDay}=await engine;const p=planDay({start:540,end:660,commitments:[{start:540,end:600},{start:570,end:630}],tasks:[{id:'a',time:30}]});assert.equal(p.scheduled[0].start,630);});
test('completed tasks excluded',async()=>{const {planDay}=await engine;assert.equal(planDay({tasks:[{id:'a',done:true,time:20}]}).scheduled.length,0);});
