import test from 'node:test';
import assert from 'node:assert/strict';
import {basis,prepare,gate,measure,probabilities,equivalent,tolerance} from '../js/physics.mjs';
import {sequence,pairSteps,pairDistribution,pairTrial,denseSteps,teleportSteps,aliceResult,readout} from '../js/protocols.mjs';
import {lessons} from '../js/lessons.mjs';
import {gateReason,trialCaption,saveRun} from '../js/play.mjs';
import {distribution,singleBatch,runBatch} from '../js/trials.mjs';

const zero=basis(), one=basis(1,1);
function same(actual,expected){
  assert.equal(actual.length,expected.length);
  actual.forEach((p,i)=>assert.ok(Math.abs(p-expected[i])<tolerance,`${actual} vs ${expected}`));
}

test('the six questions and concept checks agree with the teaching key',()=>{
  assert.deepEqual(lessons.map(l=>l.predict.answer),[0,2,1,1,2,1]);
  assert.deepEqual(lessons.map(l=>l.check.answer),[1,0,1,0,0,1]);
  for(const lesson of lessons){
    assert.equal(new Set([lesson.predict.hint,lesson.tryHint,lesson.challenge.hint]).size,3);
    assert.ok(lesson.challenge.solution.length);
  }
});

test('1 · enumerate every three-gate X/I route from white',()=>{
  const routes=Array.from({length:8},(_,i)=>[4,2,1].map(bit=>i&bit?'X':'I').join(''));
  assert.deepEqual(routes.filter(route=>equivalent(sequence(one,route),zero)),['IIX','IXI','XII','XXX']);
  assert.ok(equivalent(sequence(one,'XIX'),one));
});

test('2 · fresh X and H preparations, frequencies and actual captions',()=>{
  for(const n of [1,10,100]){
    const a=singleBatch(zero,['X'],n,()=>.01);
    assert.deepEqual(a.counts,[0,n]);
    same(a.theory,[0,1]);
    const b=singleBatch(zero,['H'],n,()=>.9);
    assert.deepEqual(b.counts,[0,n]);
    same(b.theory,[.5,.5]);
  }
  let i=0;
  const observed=singleBatch(zero,['H'],10,()=>i++<6?.1:.9);
  same(observed.theory,[.5,.5]);
  assert.deepEqual(observed.counts,[6,4]);
  assert.match(trialCaption(zero,['H']),/apply H and measure once.*50% chance/);
  assert.match(trialCaption(zero,['X']),/apply X and measure once.*0%.*100%/);
  assert.match(trialCaption(one,['X']),/1⟩ \(white\).*apply X.*100%.*0%/);
  assert.doesNotMatch(trialCaption(one,[]),/apply|intermediate|Z reading/);
  assert.equal(measure(measure(gate(zero,'H'),[0],()=>.1).state,[0],()=>.9).bits,'0');
});

test('3 · the pause, gate and intermediate meter produce distinct predictions',()=>{
  const plus=gate(zero,'H'),minus=gate(plus,'Z');
  for(const input of [zero,one]){
    const feedback=gateReason('H',input,gate(input,'H'));
    assert.match(feedback,/split.*50%/);
    assert.doesNotMatch(feedback,/cancel/);
  }
  assert.match(gateReason('H',plus,gate(plus,'H')),/to 1 cancel/);
  assert.match(gateReason('H',minus,gate(minus,'H')),/to 0 cancel/);
  assert.match(gateReason('Z',zero,zero),/stays black/);
  assert.match(gateReason('Z',one,gate(one,'Z')),/stays white/);
  assert.match(gateReason('Z',plus,minus),/sign.*percentages stay/);
  same(distribution(zero,['H','H']),[1,0]);
  same(distribution(zero,['H','Z','H']),[0,1]);
  same(distribution(zero,['H','M','H']),[.5,.5]);
  assert.match(trialCaption(zero,['H','M','H']),/H → measure → H.*intermediate measurement afresh.*50%/);
});

test('4 · fresh pairs count agreement by trial, with Ψ+ the only mystery match',()=>{
  const matches=[];
  for(const type of ['Phi+','Phi-','Psi+','Psi-','mix','independent']){
    const agreement=[];
    for(const setting of ['Z','X']){
      const theory=pairDistribution(pairSteps(type).at(-1).states,setting);
      let i=0;
      // Cycle through four detector draws. The mixture also needs a fresh coin.
      const draws=type==='mix'?[.1,.1,.9,.4,.1,.6,.9,.9]:[.1,.4,.6,.9];
      const {counts}=runBatch(100,theory,()=>pairTrial(type,setting,()=>draws[i++%draws.length]).outcome);
      same(counts.map(n=>n/100),theory);
      agreement.push(counts[0]+counts[3]);
      if(type.startsWith('P')) same([theory[0]+theory[1],theory[0]+theory[2]],[.5,.5]);
    }
    if(agreement[0]===0 && agreement[1]===100) matches.push(type);
  }
  assert.deepEqual(matches,['Psi+']);
});

test('5 · omitting H hides the phase difference between 01 and 11',()=>{
  const outputs=['X','XZ'].map(encoder=>denseSteps(encoder,true).at(-1).state);
  assert.ok(!equivalent(...outputs));
  for(const state of outputs) same(probabilities(state),[0,.5,0,.5]);
  same(probabilities(denseSteps('X').at(-1).state),[0,1,0,0]);
  same(probabilities(denseSteps('XZ').at(-1).state),[0,0,0,1]);
  same(probabilities(denseSteps('I').at(-1).state),[1,0,0,0]);
});

test('6 · Alice’s bits are uniform, while recovery depends on the correction',()=>{
  for(const p of [.75,.25]){
    const state=teleportSteps(prepare(p)).at(-1);
    same(probabilities(state,[0,1]),[.25,.25,.25,.25]);
    const {bob}=aliceResult(state,1);
    same(probabilities(bob),[1-p,p]);
    assert.ok(equivalent(gate(bob,'X'),prepare(p)));
  }
  const plus=prepare(.5),{bob}=aliceResult(teleportSteps(plus).at(-1),2);
  same(probabilities(bob),[.5,.5]);
  for(const [state,expected] of [[plus,0],[gate(bob,'I'),1],[gate(bob,'Z'),0]]){
    same(probabilities(readout(state,'X')),[1-expected,expected]);
  }
});

test('independent quiz and protocol checkpoint keys follow the core lessons',async()=>{
  const {QUIZ_BANK,CHECKPOINTS}=await import('../js/content.mjs');
  assert.deepEqual(QUIZ_BANK.map(q=>q.c),[0,1,1,1,1,2,1,0,1,1,1,1]);
  assert.deepEqual(QUIZ_BANK.map(q=>q.lesson),[0,1,2,0,2,1,3,3,4,4,5,5]);
  assert.deepEqual(CHECKPOINTS.bell.map(q=>q.c),[0,1,1,0]);
  assert.deepEqual(CHECKPOINTS.dense.map(q=>q.c),[2,0,1,0]);
  assert.deepEqual(CHECKPOINTS.tel.map(q=>q.c),[0,1,1,0]);
  for(const item of [...QUIZ_BANK,...Object.values(CHECKPOINTS).flat()]){
    assert.doesNotMatch(item.q,/Pauli.Y|H\|1⟩|Ψ|complex phase/);
  }
});

test('student scripts keep questions, hints and worked solutions in lesson order',async()=>{
  const {readFile}=await import('node:fs/promises');
  const text=await readFile(new URL('../docs/lessons.md',import.meta.url),'utf8');
  const scripts=text.split(/^## \d\. /m).slice(1);
  assert.equal(scripts.length,lessons.length);
  for(const [i,lesson] of lessons.entries()){
    const script=scripts[i];
    assert.ok(script.startsWith(lesson.title));
    assert.deepEqual([...script.matchAll(/^### (\w+)/gm)].map(r=>r[1]),['Predict','Try','Explain','Check','Challenge']);
    for(const line of [lesson.predict.prompt,lesson.predict.hint,lesson.tryHint,lesson.check.prompt,lesson.challenge.hint,...lesson.challenge.solution]){
      assert.ok(script.includes(line.replaceAll(/<\/?b>/g,'**')),line);
    }
    assert.equal(script.match(/<details>/g).length,script.match(/<\/details>/g).length);
  }
});

test('3 · save only completed comparisons from zero and preserve the other run on reset',()=>{
  const runs={};
  function record(ops,start=zero){
    const past=[{state:start}];
    let state=start;
    for(const op of ops){
      state=op==='M'?measure(state,[0],()=>0).state:gate(state,op);
      past.push({op,state});
    }
    return saveRun(runs,past,measure(state,[0],()=>0));
  }
  for(const ops of ['H','HMH','HHM','HZ','HXH']) assert.equal(record(ops),null);
  assert.equal(record('HH',one),null);
  assert.deepEqual(runs,{});
  assert.equal(record('HZH'),'B');
  assert.equal(runs.A,undefined);
  assert.equal(record('HH'),'A');
  assert.deepEqual([runs.A.bit,runs.B.bit],[0,1]);
  assert.ok(equivalent(runs.A.before,sequence(zero,'H')));
  assert.ok(equivalent(runs.B.before,sequence(zero,'HZ')));
  for(const run of Object.values(runs)) same(probabilities(run.before),[.5,.5]);
});
