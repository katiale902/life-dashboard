const {test}=require('node:test');
const assert=require('node:assert/strict');
async function fixture({allowed=true, row={payload:{goals:[]},revision:2}, conflict=false}={}) {
 const {createCloudSync}=await import('../assets/cloud-sync.mjs');
 const calls=[];
 const client={auth:{getUser:async()=>({data:{user:{id:'a'}}})},from(name){
  const q={select(){return q},eq(k,v){calls.push([k,v]);return q},insert(v){calls.push(['insert',v]);return q},update(v){calls.push(['update',v]);return q},async maybeSingle(){return {data:name==='dashboard_members'?(allowed?{user_id:'a'}:null):conflict?null:row,error:null}}};return q;
 }};
 return {sync:createCloudSync(client,p=>Array.isArray(p?.goals)),calls};
}
test('nonmembers cannot load',async()=>{const {sync}=await fixture({allowed:false});await assert.rejects(sync.load(),/Invitation/);});
test('loads own revision',async()=>{const {sync}=await fixture();assert.deepEqual(await sync.load(),{payload:{goals:[]},revision:2,userId:'a'});});
test('rejects another account revision',async()=>{const {sync}=await fixture();await assert.rejects(sync.save({goals:[]},{userId:'b',revision:2}),/Reload/);});
test('rejects stale update',async()=>{const {sync,calls}=await fixture({conflict:true});await assert.rejects(sync.save({goals:[]},{userId:'a',revision:2}),/Conflicting/);assert.ok(calls.some(x=>x[0]==='revision'&&x[1]===2));});
test('rejects malformed payload',async()=>{const {sync}=await fixture();await assert.rejects(sync.save({}, {userId:'a',revision:2}),/Invalid/);});
