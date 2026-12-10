const {test}=require('node:test');
const assert=require('node:assert/strict');
const mod=import('../assets/recurrence.mjs');
test('daily recurrence crosses year',async()=>{const {nextOccurrence}=await mod;assert.equal(nextOccurrence('2026-12-31','2026-12-31','daily'),'2027-01-01');});
test('overdue weekly action skips missed occurrences',async()=>{const {nextOccurrence}=await mod;assert.equal(nextOccurrence('2026-01-01','2026-01-20','weekly'),'2026-01-22');});
test('no repeat or invalid date returns null',async()=>{const {nextOccurrence}=await mod;assert.equal(nextOccurrence('2026-01-01','2026-01-01','none'),null);assert.equal(nextOccurrence('2026-02-30','2026-03-01','daily'),null);});
test('calendar projects recurring appointments without mutation',async()=>{const {eventsForDay}=await mod;const e=[{id:'a',date:'2026-01-01',repeat:'weekly'},{id:'b',date:'2026-01-08'}];assert.deepEqual(eventsForDay(e,'2026-01-08').map(x=>x.id),['a','b']);assert.equal(e[0].date,'2026-01-01');assert.equal(eventsForDay(e,'2025-12-25').length,0);});
