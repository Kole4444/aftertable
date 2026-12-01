/* Latest-ready-first compatible allocation. Per-type capacity is independent. */
(function (root) {
  'use strict';
  const materials = ['Folders','Badges','Notebooks','Tote bags'];
  const destinations = [
    {id:'kit', name:'Welcome Kit Crew', cutoff:2, capacities:{Folders:10,Badges:0,Notebooks:8,'Tote bags':7}},
    {id:'swap', name:'Campus Swap Shelf', cutoff:5, capacities:{Folders:8,Badges:4,Notebooks:10,'Tote bags':4}},
    {id:'studio', name:'Maker Studio', cutoff:9, capacities:{Folders:4,Badges:15,Notebooks:2,'Tote bags':6}}
  ];
  const samples = [
    {id:'F1', label:'Blue presentation folders', type:'Folders', qty:12, ready:1, condition:'Reusable'},
    {id:'B1', label:'Unprinted name badges', type:'Badges', qty:18, ready:3, condition:'Reusable'},
    {id:'N1', label:'Spare workshop notebooks', type:'Notebooks', qty:16, ready:6, condition:'Reusable'},
    {id:'T1', label:'Torn tote bags', type:'Tote bags', qty:3, ready:0, condition:'Damaged'}
  ];
  function plan(batches, sites, delay=0){
    const capacity = Object.fromEntries(sites.map(s=>[s.id,{...s.capacities}]));
    const ordered = [...batches].sort((a,b)=>b.ready-a.ready || String(a.id).localeCompare(String(b.id)));
    const byCutoff = [...sites].sort((a,b)=>a.cutoff-b.cutoff || String(a.id).localeCompare(String(b.id)));
    const allocations = [], exceptions = [];
    for (const b of ordered){
      let left = b.qty;
      if (b.condition === 'Reusable') for (const s of byCutoff){
        if (b.ready+delay>s.cutoff || !(capacity[s.id][b.type]>0)) continue;
        const qty=Math.min(left,capacity[s.id][b.type]);
        allocations.push({id:b.id,label:b.label, type:b.type, recipient:s.name, qty, cutoff:s.cutoff});
        capacity[s.id][b.type]-=qty; left-=qty;
        if (!left) break;
      }
      if(left) exceptions.push({id:b.id,label:b.label,type:b.type,qty:left,reason:b.condition!=='Reusable'?'Inspect for repair before reusing':!sites.some(s=>s.cutoff>=b.ready+delay && s.capacities[b.type]>0)?'No compatible pickup window':'Compatible capacity exhausted'});
    }
    const total=batches.reduce((acc,b)=>acc+b.qty,0);
    const matched=allocations.reduce((acc,b)=>acc+b.qty,0);
    return {total,matched,unmatched:total-matched,allocations,exceptions};
  }
  if(typeof module==='object' && module.exports) module.exports={materials,destinations,samples,plan};
  else root.WastePlan={materials,destinations,samples,plan};
})(globalThis);
