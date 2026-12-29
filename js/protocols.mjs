import {basis,probabilities,gate,cnot,cx,inspect,measure,equivalent,prepare} from './physics.mjs';

export const sequence = (state,gates) => [...gates].reduce((s,g)=>gate(s,g),state);
export const operations = ['I','X','Z','XZ'];
export const messages = ['00','01','10','11'];

export function pairSteps(type){
  let s=basis(2);
  const steps=[{state:s,states:[s],text:'Start with |00⟩.'}];
  function step(state,text){
    s=state;
    steps.push({state,states:[state],text});
  }
  if(type==='mix') return [{states:[basis(2),basis(2,3)],text:'For each fresh preparation a fair coin chooses 00 or 11. This classical mixture has no single ket.'}];
  if(type.startsWith('Psi')) step(gate(s,'X',1),'X flips q1 to |1⟩.');
  step(gate(s,'H'),'H puts q0 into an equal superposition.');
  if(type==='independent'){
    step(gate(s,'H',1),'H on q1 prepares two independent plus states.');
    return steps;
  }
  step(cnot(s,0,1),'CNOT flips target q1 where control q0 is 1. The pair is now entangled.');
  if(type.endsWith('-')) step(gate(s,'Z'),'Z changes the relative sign on the term with q0 equal to 1.');
  return steps;
}

export function denseSteps(encoder,skipH=false){
  const steps=pairSteps('Phi+');
  const encoded=sequence(steps.at(-1).state,encoder);
  const decoded=cnot(encoded,0,1);
  steps.push({state:encoded,text:'Alice applies '+[...encoder].join(' then ')+' to q0.'},
    {state:encoded,text:'Alice sends q0. Bob now holds both qubits.'},
    {state:decoded,text:'Bob applies CNOT with control q0 and target q1.'},
    {state:skipH?decoded:gate(decoded,'H'),text:skipH?'Bob skips H.':'Bob applies H to q0.'});
  return steps;
}

export function teleportSteps(input){
  const start=input.flatMap(z=>[z,cx(0),cx(0),cx(0)]);
  const shared=cnot(gate(start,'H',1),1,2);
  const linked=cnot(shared,0,1);
  return [start,shared,linked,gate(linked,'H')];
}

export function aliceResult(state,outcome,random=Math.random){
  const branch=outcome===undefined?measure(state,[0,1],random):inspect(state,[0,1],outcome);
  // Once q0 and q1 are definite, the two surviving entries are Bob's vector.
  const offset=2*branch.outcome;
  return {...branch,bob:branch.state.slice(offset,offset+2)};
}

export function generalCorrection(outcome,correction){
  return [basis(),basis(1,1),prepare(.5),prepare(.75,cx(0,1))].every(input=>{
    const {bob}=aliceResult(teleportSteps(input).at(-1),outcome);
    return equivalent(input,sequence(bob,correction));
  });
}

export function readout(state,setting){
  if(setting==='Z') return state;
  if(setting!=='X') throw new RangeError('Unknown basis');
  for(let i=0;i<Math.log2(state.length);i++) state=gate(state,'H',i);
  return state;
}

export function pairDistribution(components,setting){
  const result=[0,0,0,0];
  for(const state of components){
    probabilities(readout(state,setting)).forEach((p,i)=>{result[i]+=p/components.length;});
  }
  return result;
}

export function pairTrial(type,setting,random=Math.random){
  const {states}=pairSteps(type).at(-1);
  const selected=states.length===1?states[0]:states[Math.floor(random()*states.length)];
  return measure(readout(selected,setting),[0,1],random);
}
