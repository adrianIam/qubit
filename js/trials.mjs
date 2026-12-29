import {basis,gate,measure,probabilities,sample} from './physics.mjs';

export function runBatch(n,theory,trial){
  const counts=theory.map(()=>0);
  for(let i=0;i<n;i++) counts[trial()]++;
  return {counts,n,theory};
}

// Propagate the ensemble for theory. A Z meter merges all paths into at
// most two branches, regardless of how many measurements preceded it.
export function distribution(initial,operations){
  let paths=[{state:initial,weight:1}];
  function combine(){
    return paths.reduce((sum,{state,weight})=>{
      probabilities(state).forEach((p,i)=>{sum[i]+=weight*p;});
      return sum;
    },[0,0]);
  }
  for(const op of operations){
    paths=op==='M'?combine().map((weight,i)=>({weight,state:basis(1,i)})):
      paths.map(({state,weight})=>({state:gate(state,op),weight}));
  }
  return combine();
}

export function singleBatch(initial,operations,n,random=Math.random){
  return runBatch(n,distribution(initial,operations),()=>{
    const state=operations.reduce((s,op)=>op==='M'?measure(s,[0],random).state:gate(s,op),initial);
    return sample(probabilities(state),random);
  });
}
