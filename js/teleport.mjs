import {cx,prepare,probabilities,measure,overlap,equivalent} from './physics.mjs';
import {messages,operations,sequence,teleportSteps,aliceResult,readout,generalCorrection} from './protocols.mjs';
import {single,wires,local,percent,number} from './views.mjs';
import {option} from './pairs.mjs';

const presets={real:'Adjust P(0)',plus:'Plus',minus:'Minus',complex:'Relative i phase'};
const initial={step:0,p:.75,preset:'real',branch:null,correction:'I',reading:null};
const tel={...initial};
function inputState(){
  if(tel.preset==='real') return prepare(tel.p);
  return prepare(.5,{plus:cx(1),minus:cx(-1),complex:cx(0,1)}[tel.preset]);
}
const steps=['Prepare the input on Alice’s q0. Bob holds q2.',
  'H on q1, then CNOT with control q1 and target q2 created Φ+.',
  'CNOT with control q0 and target q1 linked the input to the pair.',
  'Alice applied H on q0. Her meter will read q0 first, then q1.'];
const actions=['Prepare shared pair','CNOT · q0 → q1','H on q0'];

function correctionView(input,branch,correction,reading,stage){
  const result=sequence(branch.bob,correction);
  const matches=equivalent(result,input);
  const all=generalCorrection(branch.outcome,correction);
  const differs=setting=>Math.abs(probabilities(readout(result,setting))[0]-probabilities(readout(input,setting))[0])>1e-9;
  let feedback;
  if(matches) feedback=all?'This correction works for every input on this branch.':
    'This works for this input. Try a different preparation before using it as a general rule.';
  else if(differs('Z')) feedback='The probabilities differ. Check whether the amplitudes need to exchange places.';
  else if(stage==='Challenge' && !reading) feedback='The Z probabilities match, but the relative phase differs. Predict the two readings before testing a setting.';
  else if(differs('X')) feedback=reading?.setting==='X'?
    'The relative phase differs. The X detector is sensitive to that difference.':
    'The Z probabilities match, but the relative phase differs. Try the X detector.';
  else feedback='The relative phase differs. Even X and Z together miss this difference. Compare the i signs in the diagrams.';
  return `<div class="readout grid"><b>Bob after ${[...correction].join(' then ')}</b>${single(result,92)}</div>
    <div id="recovery" role="status"><b>${matches?'Recovered':'Different state'}</b> · ${feedback}</div>
    <details><summary>Show the maths</summary><p>Squared overlap = ${number(overlap(input,result))}. A value of 1 means the whole states agree up to a common phase.</p></details>
    <button id="again">Try another correction</button>
    <hr><strong>Test the output</strong>
    <p>Each test measures a fresh reference input and the output of a fresh protocol run on branch ${branch.bits}, using the same correction.</p>
    <p class="small"><b>Measure in X</b> sets the detector. Choosing X as a correction applies a bit flip.</p>
    <div class="row">${['Z','X'].map(v=>`<button data-read="${v}">Measure in ${v}</button>`).join('')}</div>
    <p id="trialReading">${reading?`${reading.setting} readings · Input ${reading.input}, output ${reading.output}. One reading cannot certify an unknown state.`:''}</p>
    <button id="ckTel">Checkpoint quiz</button>`;
}

export function renderTel(root,checkpoint,stage){
  const {step,preset,p,branch,correction,reading}=tel;
  const input=inputState();
  const circuit=teleportSteps(input);
  root.innerHTML=`<section class="bench">
    <div class="spread"><strong>Teleportation</strong><span class="eyebrow">Circuit · ${step+1} of 7</span></div>
    ${step===0?`<div class="row actions"><label>Input <select id="preset">${Object.entries(presets).map(([v,label])=>option(v,preset,label)).join('')}</select></label>
      ${preset==='real'?`<label>P(0) <input type="range" id="telSlider" aria-valuetext="${percent(p)}" min="0" max="100" value="${Math.round(p*100)}"></label>`:''}</div>
      <p class="small">P(0) is the chance of 0. A split circle is schematic. Read the labelled bars for the chances of 0 and 1.${preset==='complex'?' The symbol i marks a quarter turn in phase.':''}</p>`:''}
    <div class="record"><b>Preparation record · q0</b><div id="record">${single(input,step?62:112)}</div>
      ${step?'<span class="small">Saved diagram only</span>':''}</div>
    ${step<=3?`<p id="telStatus">${steps[step]}</p>
      ${step?wires(circuit[step],['Alice / q0','Alice / q1','Bob / q2']):''}`:''}
    ${step===3?`<button class="gate" id="sample">Sample Alice’s result</button>
      <details id="inspect"><summary>Inspect a possible result</summary>
        <p>This simulator can inspect a branch. Alice cannot choose an outcome in a real experiment.</p>
        <div class="row">${messages.map(bits=>`<button data-out="${bits}">${bits}</button>`).join('')}</div></details>`:''}
    ${branch?`<p id="telStatus"><b>Alice’s bits · ${branch.bits}</b> (q0, q1) · ${percent(branch.probability)} chance · ${step===4?'Unsent':'Sent to Bob'}</p>
      ${step===4?`<div class="readout grid">${local(probabilities(circuit[3],[2]),'Bob / q2')}</div>
        <p>Bob has no message yet. His local readings alone give no information about the input.</p>
        <button class="gate" id="send">Send both bits</button>`:
        `<div class="readout grid"><b>Bob / q2 before correction</b>${single(branch.bob,88)}</div>
        ${step===5?`<div class="row"><label>Bob’s correction <select id="correction">${[...operations,'ZX'].map(g=>option(g,correction,[...g].join(' then '))).join('')}</select></label>
          <button class="gate" id="correct">Apply correction</button></div>`:correctionView(input,branch,correction,reading,stage)}`}`:''}
    <div class="row actions">
      ${step<3?`<button class="gate" id="telNext">${actions[step]}</button>`:''}
      ${step>3?'<button id="another">Another result</button>':''}
      <button id="back" ${step?'':'disabled'}>Previous step</button>
      <button id="telReset">Reset</button>
    </div>
  </section>`;
  const find=s=>root.querySelector(s);
  function update(changes,focus){
    Object.assign(tel,changes);
    renderTel(root,checkpoint,stage);
    find(focus).focus();
    document.querySelector('#announce').textContent=find('#trialReading')?.textContent||find('#recovery')?.textContent||find('#telStatus').textContent;
  }
  const nextFocus=['#telNext','#telNext','#telNext','#sample','#send','#correction','#again'];
  find('#telReset').onclick=()=>update(initial,'#preset');
  find('#back').onclick=()=>update({step:step-1,branch:step<=4?null:branch,reading:null},nextFocus[step-1]);
  if(!step){
    find('#preset').onchange=e=>update({preset:e.target.value},'#preset');
    if(preset==='real') find('#telSlider').oninput=e=>{
      tel.p=e.target.value/100;
      find('#record').innerHTML=single(inputState(),112);
      e.target.setAttribute('aria-valuetext',percent(tel.p));
    };
  }
  if(step<3) find('#telNext').onclick=()=>update({step:step+1},nextFocus[step+1]);
  if(step===3){
    const take=outcome=>update({step:4,branch:aliceResult(circuit[3],outcome)},'#send');
    find('#sample').onclick=()=>take();
    root.querySelectorAll('[data-out]').forEach(b=>b.onclick=()=>take(parseInt(b.dataset.out,2)));
  }
  if(step>3) find('#another').onclick=()=>update({step:3,branch:null,reading:null},'#sample');
  if(step===4) find('#send').onclick=()=>update({step:5},'#correction');
  if(step===5) find('#correct').onclick=()=>update({step:6,correction:find('#correction').value},'#again');
  if(step===6){
    find('#again').onclick=()=>update({step:5,reading:null},'#correction');
    root.querySelectorAll('[data-read]').forEach(b=>b.onclick=()=>{
      const setting=b.dataset.read;
      const fresh=aliceResult(teleportSteps(inputState()).at(-1),branch.outcome);
      const bit=s=>measure(readout(s,setting),[0]).bits;
      update({reading:{setting,input:bit(inputState()),output:bit(sequence(fresh.bob,correction))}},'[data-read='+setting+']');
    });
    find('#ckTel').onclick=()=>checkpoint('tel');
  }
}
