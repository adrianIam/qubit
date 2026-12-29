import test from 'node:test';
import assert from 'node:assert/strict';
import {cx,basis,prepare,gate,cnot,measure,inspect,probabilities,equivalent,tolerance,scale} from '../js/physics.mjs';
import {sequence,pairSteps,denseSteps,teleportSteps,aliceResult} from '../js/protocols.mjs';
import {ket,single,predictionOptions} from '../js/views.mjs';

const zero=basis(), one=basis(1,1), plus=prepare(.5), minus=prepare(.5,cx(-1));
const close=(a,b)=>assert.ok(Math.abs(a-b)<tolerance,`${a} vs ${b}`);

test('gates are involutions and preserve norm, including on non-leading wires',()=>{
  for(const s of [zero,one,plus,minus,prepare(.75,cx(0,1)),pairSteps('Phi-').at(-1).state,teleportSteps(minus).at(-1)]){
    for(let i=0;i<Math.log2(s.length);i++) for(const g of 'IXYZH'){
      const next=gate(s,g,i);
      close(probabilities(next).reduce((a,b)=>a+b),1);
      assert.ok(equivalent(gate(next,g,i),s));
    }
  }
  assert.equal(gate(zero,'Y')[1].im,1);
  assert.equal(gate(one,'Y')[0].im,-1);
  assert.ok(equivalent(sequence(zero,'HH'),zero));
  assert.ok(equivalent(sequence(zero,'HZH'),one));
});

test('only a common phase is redundant for states and visual choices',()=>{
  assert.ok(equivalent(plus,plus.map(z=>scale(z,-1))));
  assert.ok(!equivalent(plus,minus));
  assert.equal(ket(gate(zero,'Y')),'|1⟩');
  assert.equal(ket(minus),'(|0⟩ − |1⟩)/√2');
  for(const state of [zero,one,plus,minus,prepare(.75)]) for(const g of 'IXYZH'){
    const options=predictionOptions(state,g,()=>.3);
    assert.equal(options.filter(s=>equivalent(s,gate(state,g))).length,1);
    assert.equal(new Set(options.map(ket)).size,options.length);
  }
});

test('unequal inputs keep their weights',()=>{
  const state=prepare(.75);
  close(probabilities(state)[0],.75);
  close(probabilities(state)[1],.25);
  assert.equal(ket(state),'0.866|0⟩ + 0.5|1⟩');
  assert.match(single(state),/75%.*25%/s);
});

test('CNOT truth table, marginalisation, post-selection and remeasurement',()=>{
  [0,1,3,2].forEach((j,i)=>assert.ok(equivalent(cnot(basis(2,i),0,1),basis(2,j))));
  assert.throws(()=>cnot(basis(2),0,0));
  assert.ok(equivalent(cnot(basis(3,1),2,0),basis(3,5)));
  const pair=pairSteps('Phi+').at(-1).state;
  for(const draw of [.3,.7]){
    const branch=measure(pair,[0],()=>draw);
    assert.equal(branch.outcome,Number(draw>.5));
    close(branch.probability,.5);
    close(probabilities(branch.state,[1])[branch.outcome],1);
    assert.equal(measure(branch.state,[0],()=>1-draw).outcome,branch.outcome);
    assert.throws(()=>inspect(branch.state,[1],1-branch.outcome));
  }
  const state=teleportSteps(prepare(.75)).at(-1);
  assert.ok(equivalent(aliceResult(state,0).bob,prepare(.75)));
  assert.equal(measure(denseSteps('Z').at(-1).state,[0,1]).bits,'10');
});
