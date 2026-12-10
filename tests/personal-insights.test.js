const {test}=require('node:test');
const assert=require('node:assert/strict');
const helpers=import('../assets/personal-insights.mjs');
test('capture splits lines without discarding punctuation',async()=>{const {splitCapture}=await helpers;assert.deepEqual(splitCapture('1. Buy fruit, tea\n- Read\n\nWrite notes'),['Buy fruit, tea','Read','Write notes']);});
test('linked progress excludes unrelated actions and falls back to self rating',async()=>{const {goalProgress}=await helpers;assert.equal(goalProgress({id:'g',progress:30},[]).percent,30);assert.deepEqual(goalProgress({id:'g'},[{goalId:'g',done:true},{goalId:'g',done:false},{goalId:'other',done:true}]),{linked:2,completed:1,percent:50});});
test('weekly review counts dated completion and recorded energy only',async()=>{const {weeklyReview}=await helpers;const p=weeklyReview({tasks:[{done:true,completedOn:'2026-01-01',time:20},{done:false,completedOn:'2026-01-01',time:40},{done:true,completedOn:'2025-12-31',time:30}],energyLog:{'2026-01-01':8}},['2026-01-01','2026-01-02']);assert.equal(p.completed,1);assert.equal(p.estimatedMinutes,20);assert.equal(p.averageEnergy,8);assert.equal(p.recordedDays,1);});
test('no energy history is unknown, not zero',async()=>{const {weeklyReview}=await helpers;assert.equal(weeklyReview({tasks:[]},['2026-01-01']).averageEnergy,null);});
