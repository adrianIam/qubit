import test from 'node:test';
import assert from 'node:assert/strict';
import {basis} from '../js/physics.mjs';
import {singleBatch} from '../js/trials.mjs';

test('fresh circuits resample intermediate meters and preserve batch size',()=>{
  const draws=[.1,.1,.8,.2,.7,.9,.2,.7];
  const batch=singleBatch(basis(),['H','M','H'],4,()=>draws.shift());
  assert.deepEqual(batch.counts,[2,2]);
  assert.equal(draws.length,0);
  batch.theory.forEach(p=>assert.ok(Math.abs(p-.5)<1e-9));
  for(const n of [1,10,100,1000]){
    const {counts}=singleBatch(basis(),['H'],n,()=>.8);
    assert.deepEqual(counts,[0,n]);
  }
  assert.deepEqual(singleBatch(basis(),['H','M','X'],2,()=>.1).counts,[0,2]);
});
