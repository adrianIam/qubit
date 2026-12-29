import test from 'node:test';
import assert from 'node:assert/strict';
import {cx,basis,prepare,measure,probabilities,equivalent,overlap,tolerance} from '../js/physics.mjs';
import {pairSteps,pairDistribution,pairTrial,denseSteps,teleportSteps,aliceResult,sequence,generalCorrection,readout} from '../js/protocols.mjs';

const close=(a,b)=>assert.ok(Math.abs(a-b)<tolerance,`${a} vs ${b}`);
const same=(a,b)=>a.forEach((p,i)=>close(p,b[i]));
const match=[.5,0,0,.5], differ=[0,.5,.5,0], uniform=[.25,.25,.25,.25];

test('both detector settings for all six preparations (teaching guide, lesson 4)',()=>{
  for(const [type,z,x] of [
    ['independent',uniform,[1,0,0,0]],['mix',match,uniform],
    ['Phi+',match,match],['Phi-',match,differ],['Psi+',differ,match],['Psi-',differ,differ]
  ]){
    const {states}=pairSteps(type).at(-1);
    same(pairDistribution(states,'Z'),z);
    same(pairDistribution(states,'X'),x);
    for(const [setting,expected] of [['X',x],['Z',z]]){
      for(const draw of [.1,.4,.6,.8]){
        const result=pairTrial(type,setting,()=>draw);
        assert.ok(expected[result.outcome]>0);
        assert.equal(measure(result.state,[0,1],()=>1-draw).bits,result.bits);
      }
    }
  }
});

test('Bob decodes actual encodings, including wrong and incomplete circuits',()=>{
  for(const [msg,encoder,pair] of [['00','I','Phi+'],['01','X','Psi+'],['10','Z','Phi-'],['11','XZ','Psi-']]){
    const steps=denseSteps(encoder);
    assert.ok(equivalent(steps[3].state,pairSteps(pair).at(-1).state));
    const state=steps.at(-1).state;
    close(probabilities(state)[parseInt(msg,2)],1);
    assert.equal(measure(state,[0,1]).bits,msg);
    const skipped=denseSteps(encoder,true).at(-1).state;
    same(probabilities(skipped,[0]),[.5,.5]);
    close(probabilities(skipped,[1])[Number(msg[1])],1);
  }
  assert.notEqual(measure(denseSteps('X').at(-1).state,[0,1]).bits,'10');
});

test('all four branches recover six inputs, including a relative i',()=>{
  for(const input of [basis(),basis(1,1),prepare(.5),prepare(.5,cx(-1)),prepare(.75),prepare(.5,cx(0,1))]){
    const state=teleportSteps(input).at(-1);
    same(probabilities(state,[2]),[.5,.5]);
    same(probabilities(state,[0,1]),uniform);
    for(const [outcome,correction] of ['I','X','Z','XZ'].entries()){
      const branch=aliceResult(state,outcome);
      close(branch.probability,.25);
      close(overlap(input,sequence(branch.bob,correction)),1);
      assert.ok(generalCorrection(outcome,correction));
      assert.equal(aliceResult(state,undefined,()=>(outcome+.5)/4).outcome,outcome);
    }
  }
  assert.ok(generalCorrection(3,'ZX'));
  assert.ok(!generalCorrection(1,'I'));
  const plus=prepare(.5);
  assert.ok(equivalent(aliceResult(teleportSteps(plus).at(-1),1).bob,plus));
  const wrong=aliceResult(teleportSteps(plus).at(-1),2).bob;
  same(probabilities(readout(wrong,'X')),[0,1]);
});

test('missing X changes weights and missing Z can hide in Z probabilities',()=>{
  const input=prepare(.75),state=teleportSteps(input).at(-1);
  const noX=aliceResult(state,1).bob, noZ=aliceResult(state,2).bob;
  same(probabilities(noX),[.25,.75]);
  same(probabilities(noZ),[.75,.25]);
  close(overlap(input,noZ),.25);
});
