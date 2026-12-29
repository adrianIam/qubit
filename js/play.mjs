import {basis,gate,equivalent,measure} from './physics.mjs';
import {glyph,ket,single,predictionOptions,histogram,trialControls} from './views.mjs';
import {singleBatch} from './trials.mjs';

const names={X:'Bit flip',H:'Hadamard',Z:'Phase flip',I:'Identity',Y:'Pauli Y'};
const reasons={
  X:'X exchanges the black and white contributions.',
  H:'H combines the two contributions. Equal terms cancel on white and opposite terms cancel on black.',
  Z:'Z changes the sign on white. Only a difference between two nonzero parts changes interference.',
  I:'Identity leaves the state alone.',
  Y:'Y swaps the contributions and changes their phases. A shared phase is invisible.'
};

export function newExperiment(bit=0){
  return {history:[{state:basis(1,bit),op:'|'+bit+'⟩'}],index:0,n:100,batch:null};
}

function circuit(history){
  return `<div class="circuit" tabindex="0" aria-label="Circuit and state history, left to right">
    ${history.map(({op,state,outcome},i)=>`<div class="snapshot">
      <span class="wire"><b>${op==='M'?'M → '+outcome:op}</b></span>
      ${glyph(state,36)}<span class="sr">${ket(state)}</span></div>`).join('')}
    </div>`;
}

export function renderPlay(root,lab,guided,missed){
  const {index,history,batch,n}=lab;
  const {state,op,outcome}=history[index];
  const past=history.slice(0,index+1);
  // The batch's final detector replaces any trailing Z readings.
  const ops=past.slice(1).map(s=>s.op);
  while(ops.at(-1)==='M') ops.pop();
  const repaint=(focus,announcement)=>{
    renderPlay(root,lab,guided,missed);
    const target=root.querySelector(focus);
    (target?.disabled?root.querySelector('.readout'):target)?.focus();
    document.querySelector('#announce').textContent=announcement||'Current state '+ket(lab.history[lab.index].state);
  };
  function append(snapshot,focus){
    history.splice(index+1,Infinity,snapshot);
    lab.index++;
    lab.batch=null;
    repaint(focus,snapshot.op==='M'?'Recorded '+snapshot.outcome:undefined);
  }
  root.innerHTML=`<section class="bench">
    <div class="spread"><strong>Single qubit</strong><div class="row">
      <button id="toZero">Reset to |0⟩</button><button id="toOne">Reset to |1⟩</button></div></div>
    <div class="readout grid" tabindex="-1">
      <span class="eyebrow">${index===0?'Preparation':op==='M'?'Recorded bit · '+outcome:'After '+op}</span>
      ${single(state,122)}
    </div>
    <div class="gates">${Object.entries(names).map(([g,name])=>`<button data-g="${g}"><b>${g}</b>${name}</button>`).join('')}</div>
    <div id="predictSlot"></div>
    <div class="spread"><strong>Circuit · q0</strong><div class="row">
      <button id="undo" ${index?'':'disabled'}>Undo</button>
      <button id="redo" ${index<history.length-1?'':'disabled'}>Redo</button></div></div>
    ${circuit(past)}
    <p class="small">${past.some(s=>s.op==='M')?'M records a Z reading. Undo revisits a simulation snapshot. It cannot reverse a real measurement.':'Read left to right. Each circle shows the state at that step.'}</p>
    <button id="measure" class="gate">Measure this qubit</button>
    <details><summary>Gate guide</summary>${Object.values(reasons).map(r=>`<p>${r}</p>`).join('')}</details><hr><div class="spread"><strong>Fresh preparations</strong>${trialControls(n)}</div>
    <p class="small">Each run starts at ${history[0].op}${ops.length?', repeats '+ops.join(' → '):''} and takes one Z reading. Intermediate meters are sampled again. Your single run stays on screen.</p>
    <div role="status" id="results">${batch?histogram(batch):''}</div>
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
  find('#size').onchange=e=>{lab.n=Number(e.target.value);};
  find('#run').onclick=()=>{
    lab.batch=singleBatch(history[0].state,ops,lab.n);
    find('#results').innerHTML=histogram(lab.batch);
  };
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
    info.innerHTML=`<p>${right?'Correct.':'Not quite.'} You chose ${ket(chosen)}. ${reasons[g]}</p>
      <div class="row">${glyph(state,44)} ${g} → ${glyph(correct,44)} ${ket(correct)}</div>
      <div class="row"><button id="retryGate">Try again</button><button class="gate" id="apply">Continue</button></div>`;
    info.querySelector('#apply').onclick=commit;
    info.querySelector('#retryGate').onclick=()=>predictGate(slot,g,state,correct,commit,missed);
    info.querySelector('#apply').focus();
  });
  buttons[0].focus();
}
