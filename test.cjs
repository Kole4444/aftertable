const assert=require('node:assert/strict');
const {plan,samples,destinations}=require('./src/plan.js');
const p=plan(samples,destinations);
assert.equal(p.total,49);assert.equal(p.matched,32);assert.equal(p.unmatched,17);
assert.equal(plan(samples,destinations,4).matched,27);
assert.equal(plan([],destinations).matched,0);
assert.equal(plan(samples,destinations,10).matched,0);
assert(!p.allocations.some(a=>a.id==='T1'));
for(const site of destinations)for(const [type,limit] of Object.entries(site.capacities)){
 const assigned=p.allocations.filter(a=>a.recipient===site.name&&a.type===type).reduce((sum,a)=>sum+a.qty,0);
 assert(assigned<=limit);
}
for(const batch of samples){ const sum=[...p.allocations,...p.exceptions].filter(a=>a.id===batch.id).reduce((s,a)=>s+a.qty,0);assert.equal(sum,batch.qty); }
assert.equal(plan([{id:'A',label:'early',type:'Folders',qty:7,ready:0,condition:'Reusable'},{id:'B',label:'late',type:'Folders',qty:7,ready:4,condition:'Reusable'}],destinations).matched,14);
console.log('Allocation tests passed');
