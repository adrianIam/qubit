import {basis,gate,equivalent,measure,probabilities,tolerance} from './physics.mjs';
import {glyph,ket,single,percent,predictionOptions,histogram,trialControls} from './views.mjs';
import {singleBatch,distribution} from './trials.mjs';

const names={X:'Bit flip',H:'Hadamard',Z:'Phase flip',I:'Identity',Y:'Pauli Y'};
const reasons={
  X:'X exchanges the black and white contributions.',
  H:'H splits a solid circle or combines contributions on a split circle.',
  Z:'The Z gate changes the sign of the white contribution.',
  I:'Identity leaves the state alone.',
  Y:'Y swaps the contributions and changes their phases. A shared phase is invisible.'
};

export function newExperiment(bit=0){
  return {history:[{state:basis(1,bit),op:'|'+bit+'⟩'}],index:0,n:100,batch:null};
}

// Use the same input and gate result as the drawing, including common phases.
export function gateReason(g,state,result){
  const black=equivalent(state,basis()),white=equivalent(state,basis(1,1));
  if(g==='H'){
    if(black) return 'H splits black into plus. Each reading has a 50% chance.';
    if(white) return 'H splits white into minus. Both chances are 50%, with a minus sign on white.';
    if(equivalent(result,basis())) return 'With plus, the contributions to 1 cancel. H leaves black, so the reading will be 0.';
    if(equivalent(result,basis(1,1))) return 'With minus, the contributions to 0 cancel. H leaves white, so the reading will be 1.';
  }
  if(g==='Z'){
    if(black) return 'There is no white contribution for Z to change. The circle stays black.';
    if(white) return 'Only white is present. Z changes the sign of the whole state, so the circle stays white.';
    return 'Z reverses the sign on white. The relative sign changes, but the two percentages stay the same.';
  }
  return reasons[g];
}

export function trialCaption(initial,ops){
  const start=equivalent(initial,basis())?'|0⟩ (black)':'|1⟩ (white)';
  const sequence=ops.map(op=>op==='M'?'measure':op).join(' → ');
  const replay=ops.includes('M')
    ?`We follow ${sequence} and then measure once more. Each trial takes every intermediate measurement afresh.`
    :`We ${ops.length?'apply '+sequence+' and ':''}measure once, recording 0 (black) or 1 (white).`;
  const [p0,p1]=distribution(initial,ops);
  const prediction=Math.abs(p0-p1)<tolerance
    ?'Compare the results with the predicted 50% chance of each outcome.'
    :`The predicted chance of 0 is ${percent(p0)} and the chance of 1 is ${percent(p1)}.`;
  return `Each trial starts with a fresh qubit in ${start}. ${replay} ${prediction}`;
}

const plus=gate(basis(),'H'),minus=gate(plus,'Z');
function shortKet(state){
  if(equivalent(state,plus)) return '|+⟩';
  if(equivalent(state,minus)) return '|−⟩';
  return ket(state);
}

function circuit(history){
  return `<div class="circuit" tabindex="0" aria-label="Circuit and state history, left to right">
    ${history.map(({op,state,outcome},i)=>`<div class="snapshot">
      <span class="wire"><b>${op==='M'?'M → '+outcome:op}</b></span>
      ${glyph(state,36)}<span class="sr">${shortKet(state)}</span></div>`).join('')}
    </div>`;
}

const sequences={A:'HH',B:'HZH'};

// Only the first measurement of an uninterrupted run from zero qualifies.
export function saveRun(runs,past,reading){
  const gates=past.slice(1).map(s=>s.op).join('');
  const run=Object.keys(sequences).find(key=>sequences[key]===gates);
  if(!run || !equivalent(past[0].state,basis())) return null;
  runs[run]={before:past.at(-2).state,bit:reading.outcome};
  return run;
}

function comparison(runs){
  const keys=Object.keys(sequences);
  const row=(label,cell)=>`<tr><th scope="row">${label}</th>${keys.map(key=>
    `<td>${runs[key]?cell(runs[key]):'—'}</td>`).join('')}</tr>`;
  return `<table class="comparison">
    <caption>Compare your runs</caption>
    <thead><tr><th scope="col">Gates</th>${keys.map(key=>
      `<th scope="col">Run ${key}<br>${[...sequences[key]].join(' → ')}</th>`).join('')}</tr></thead>
    <tbody>
      ${row('Before final H',r=>glyph(r.before,48)+shortKet(r.before))}
      ${[0,1].map(bit=>row('P('+bit+') before final H',r=>percent(probabilities(r.before)[bit]))).join('')}
      ${row('Final reading',r=>`<strong>${r.bit}</strong>`)}
    </tbody>
  </table>
  <p class="small runNote"></p>
  <p class="small">${runs.A&&runs.B?'What changed before the final H, and what stayed the same?':'Reset keeps saved results. A dash means the run has not been measured yet.'}</p>`;
}

export function renderPlay(root,lab,guided,missed,runs=null){
  const {index,history,batch,n}=lab;
  const {state,op,outcome}=history[index];
  const past=history.slice(0,index+1);
  // The batch's final detector replaces any trailing Z readings.
  const ops=past.slice(1).map(s=>s.op);
  while(ops.at(-1)==='M') ops.pop();
  const repaint=(focus,announcement)=>{
    renderPlay(root,lab,guided,missed,runs);
    const target=root.querySelector(focus);
    (target?.disabled?root.querySelector('.readout'):target)?.focus();
    document.querySelector('#announce').textContent=announcement||'Current state '+root.querySelector('.ket').textContent;
  };
  function append(snapshot,focus){
    history.splice(index+1,Infinity,snapshot);
    lab.index++;
    lab.batch=null;
    let message;
    if(snapshot.op==='M'){
      message='Recorded '+snapshot.outcome;
      if(runs){
        const key=saveRun(runs,past,snapshot);
        message+=key?'. Run '+key+' saved.':'. Table unchanged. Reset to |0⟩ and complete Run A or B before measuring.';
      }
    }
    repaint(focus,message);
    if(runs && message) root.querySelector('.runNote').textContent=message;
  }
  root.innerHTML=`<section class="bench">
    <div class="spread"><strong>Single run · one qubit</strong><div class="row">
      <button id="toZero">Reset to |0⟩</button><button id="toOne">Reset to |1⟩</button></div></div>
    <div class="readout grid" tabindex="-1">
      <span class="eyebrow">${index===0?'Preparation':op==='M'?'Recorded bit · '+outcome:'After '+op}</span>
      ${single(state,122,guided?shortKet(state):ket(state))}
    </div>
    ${guided?'<p class="small gateNote">To apply a gate, select it, choose a circle and press <b>Continue</b>.</p>':''}
    <div class="gates">${Object.entries(names).map(([g,name])=>`<button data-g="${g}"><b>${g}</b>${name}</button>`).join('')}</div>
    <div id="predictSlot"></div>
    <div class="spread"><strong>Circuit · q0</strong><div class="row">
      <button id="undo" ${index?'':'disabled'}>Undo</button>
      <button id="redo" ${index<history.length-1?'':'disabled'}>Redo</button></div></div>
    ${circuit(past)}
    <p class="small">${past.some(s=>s.op==='M')?'M marks a measurement. Undo revisits the saved state in this simulation.':'Read left to right. Each circle shows the state at that step.'}</p>
    <button id="measure" class="gate">Measure this qubit</button>
    <details><summary>Gate guide</summary>${Object.values(reasons).map(r=>`<p>${r}</p>`).join('')}</details>
    ${runs?comparison(runs):`<hr><div class="spread"><strong>Fresh trials</strong>${trialControls(n)}</div>
    <p class="small" id="trialCaption">${trialCaption(history[0].state,ops)}</p>
    <div role="status" id="results">${batch?histogram(batch):''}</div>`}
  </section>`;
  const find=selector=>root.querySelector(selector);
  find('.circuit').scrollLeft=find('.circuit').scrollWidth;
  for(const [id,bit] of [['#toZero',0],['#toOne',1]]) find(id).onclick=()=>{
    Object.assign(lab,newExperiment(bit),{n});
    repaint(id);
  };
  for(const [id,delta] of [['#undo',-1],['#redo',1]]) find(id).onclick=()=>{
    lab.index+=delta;
    lab.batch=null;
    repaint(id);
  };
  find('#measure').onclick=()=>append({...measure(state,[0]),op:'M'},'#measure');
  if(!runs){
    find('#size').onchange=e=>{lab.n=Number(e.target.value);};
    find('#run').onclick=()=>{
      lab.batch=singleBatch(history[0].state,ops,lab.n);
      find('#results').innerHTML=histogram(lab.batch);
    };
  }
  root.querySelectorAll('[data-g]').forEach(button=>button.onclick=()=>{
    const g=button.dataset.g;
    const correct=gate(state,g);
    const commit=()=>append({state:correct,op:g},'[data-g='+g+']');
    if(!guided) return commit();
    predictGate(find('#predictSlot'),g,state,correct,commit,missed);
  });
}

function predictGate(slot,g,state,correct,commit,missed){
  const options=predictionOptions(state,g);
  slot.innerHTML=`<div class="pred"><strong>Which circle follows ${g}?</strong>
    <div class="opts">${options.map(o=>`<button class="opt">${glyph(o,60)}</button>`).join('')}</div>
    <div role="status" id="predFeedback"></div></div>`;
  const buttons=slot.querySelectorAll('.opt');
  buttons.forEach((button,i)=>button.onclick=()=>{
    const chosen=options[i], right=equivalent(chosen,correct);
    if(!right) missed();
    buttons.forEach((b,j)=>{
      b.disabled=true;
      if(equivalent(options[j],correct)) b.classList.add('correct');
      else if(j===i) b.classList.add('wrong');
    });
    const info=slot.querySelector('#predFeedback');
    info.innerHTML=`<p>${right?'Correct.':'Not quite.'} You chose ${shortKet(chosen)}. ${gateReason(g,state,correct)}</p>
      <div class="row">${glyph(state,44)} ${g} → ${glyph(correct,44)} ${shortKet(correct)}</div>
      <div class="row"><button id="retryGate">Try again</button><button class="gate" id="apply">Continue</button></div>`;
    info.querySelector('#apply').onclick=commit;
    info.querySelector('#retryGate').onclick=()=>predictGate(slot,g,state,correct,commit,missed);
    info.querySelector('#apply').focus();
  });
  buttons[0].focus();
}
