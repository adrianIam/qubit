import {measure,probabilities} from './physics.mjs';
import {pairSteps,pairDistribution,pairTrial,denseSteps,operations,messages} from './protocols.mjs';
import {bars,local,ket,histogram,trialControls} from './views.mjs';
import {runBatch} from './trials.mjs';

const preparations={
  'Phi+':'Φ+ · Phi plus','Phi-':'Φ− · Phi minus','Psi+':'Ψ+ · Psi plus','Psi-':'Ψ− · Psi minus',
  independent:'Independent plus states',mix:'Shared random bit'
};
const bell={type:'Phi+',step:0,setting:'Z',measured:null,n:100,batch:null};
const dense={message:'10',encoder:'I',step:0,skip:false,result:null};
export const option=(value,selected,label=value)=>
  `<option value="${value}" ${value===selected?'selected':''}>${label}</option>`;

function pair(probs,state,linked,owner='Alice',ketLabel='Joint state'){
  const [a,b,c,d]=probs;
  return `<div class="readout grid">
    <div class="pair ${linked?'linked':''}">
      ${local([a+b,c+d],owner+' / q0')}${local([a+c,b+d],'Bob / q1')}
    </div>
    ${linked?'<b>Entangled pair</b>':''}
    ${state?`<div class="small">${ketLabel}</div><div class="ket">${ket(state)}</div>`:'<b>Classical mixture</b>'}
  </div>`;
}

export function renderBell(root,checkpoint){
  const {type,step,setting,measured,n,batch}=bell;
  const steps=pairSteps(type), final=steps.length-1;
  const {states,state,text}=steps[step];
  const ready=step===final;
  const theory=pairDistribution(states,setting);
  const shown=measured?probabilities(measured.state):theory;
  const afterCnot=step>=(type.startsWith('Psi')?3:2);
  const linked=afterCnot&&!measured&&type!=='independent';
  root.innerHTML=`<section class="bench">
    <div class="spread"><label>Preparation <select id="bsel">${Object.entries(preparations).map(([v,name])=>option(v,type,name)).join('')}</select></label>
      <label>Both detectors <select id="basis">${['Z','X'].map(v=>option(v,setting)).join('')}</select></label></div>
    <p class="small">Alice’s bit comes first. Circles give local chances in ${setting}. A split alone cannot identify a pure plus state. Record your counts before changing the preparation or setting.</p>
    ${pair(shown,measured?.state??state,linked,'Alice',measured?
      (setting==='X'?'Measured ket · rotated detector frame':'Measured ket'):
      (setting==='X'?'Prepared ket · before detector H':'Prepared ket'))}
    <p role="status" id="pairStatus">${measured?`Measured q0=${measured.bits[0]}, q1=${measured.bits[1]}. Repeating this measurement gives the same bits.`:text}</p>
    ${setting==='X'?'<p class="small">X readout applies H to each wire first. The detector labels mean 0 for plus and 1 for minus. The X gate flips a bit.</p>':''}
    <div class="row">
      ${ready?`<button class="gate" id="measureBtn">Measure${measured?' again':''}</button>
        ${measured?'<button id="prepare">Prepare another pair</button>':''}`:
        '<button class="gate" id="nextStep">Next step</button><button id="finishPair">Finish preparation</button>'}
      <button id="back" ${!step&&!measured?'disabled':''}>Previous step</button>
      <button id="resetBell">Reset</button>
    </div>
    <hr><div class="spread"><div><strong>Joint probabilities · ${setting}</strong>
      <p class="small">${measured?'Same pair, measured again':ready?'Prepared pair':'At this step'}</p></div>${bars(shown)}</div>
    ${ready?`<hr><div class="spread"><strong>Fresh pairs · ${setting}</strong>${trialControls(n)}</div>
    <p class="small">Count agreements by adding the 00 and 11 counts.</p>
    <div id="results" role="status">${batch?histogram(batch):''}</div>
    <hr><button id="ckBell">Checkpoint quiz</button>`:''}</section>`;
  const find=s=>root.querySelector(s);
  function update(changes,focus){
    Object.assign(bell,changes);
    renderBell(root,checkpoint);
    find(focus)?.focus();
    document.querySelector('#announce').textContent=find('#pairStatus').textContent;
  }
  const fresh={measured:null,batch:null};
  find('#bsel').onchange=e=>update({...fresh,type:e.target.value,step:0},'#bsel');
  find('#basis').onchange=e=>update({...fresh,setting:e.target.value},'#basis');
  find('#resetBell').onclick=()=>update({...fresh,step:0},'#resetBell');
  find('#back').onclick=()=>update({...fresh,step:measured?step:step-1},'#resetBell');
  if(!ready){
    find('#nextStep').onclick=()=>update({step:step+1},step+1===final?'#measureBtn':'#nextStep');
    find('#finishPair').onclick=()=>update({step:final},'#measureBtn');
    return;
  }
  find('#measureBtn').onclick=()=>{
    if(!measured) update({measured:pairTrial(type,setting)},'#measureBtn');
    else find('#pairStatus').textContent=`Repeated reading q0=${measured.bits[0]}, q1=${measured.bits[1]}. This pair is already measured.`;
  };
  if(measured) find('#prepare').onclick=()=>update({measured:null},'#measureBtn');
  find('#size').onchange=e=>{bell.n=Number(e.target.value);};
  find('#run').onclick=()=>{
    bell.batch=runBatch(bell.n,theory,()=>pairTrial(type,setting).outcome);
    find('#results').innerHTML=histogram(bell.batch);
  };
  find('#ckBell').onclick=()=>checkpoint('bell');
}

export function renderDense(root,checkpoint,stage){
  const {message,encoder,step,skip,result}=dense;
  const {state,text}=denseSteps(encoder,skip)[step];
  const next=['H on q0','CNOT · q0 → q1','Apply encoder','Send q0 to Bob','CNOT · q0 → q1','H on q0','Measure both'];
  let caption=text;
  if(result){
    caption=`Read ${result.bits}. ${message===result.bits?'Message matched.':'Different from '+message+'.'}`;
    if(skip){
      caption+=stage==='Challenge'?' Compare this reading with the bars before measurement.':
        ' Without H, q0 was random. Even a match can happen by chance.';
    }else if(message!==result.bits){
      if(encoder==='I') caption+=' I kept the shared pair unchanged. Bob’s CNOT and H undid the preparation, giving 00.';
      caption+=' Reset and try another encoder.';
    }
  }
  root.innerHTML=`<section class="bench">
    <div class="spread"><label>Message to send <select id="dsel">${messages.map(v=>option(v,message)).join('')}</select></label>
    <span class="eyebrow">Circuit · ${result?8:step+1} of 8</span></div>
    ${pair(probabilities(result?.state??state),result?.state??state,step>=2&&step<=4,step<4?'Alice':'Bob')}
    <p id="denseStatus" role="status">${caption}</p>
    ${step===0?'<p class="small">Changing the message or resetting starts a new circuit. Choose Alice’s operation again after CNOT.</p>':''}
    ${step===2?`<label>Alice’s operation on q0 <select id="encoder">${operations.map(v=>option(v,encoder,[...v].join(' then '))).join('')}</select></label>`:''}
    ${step>2?`<p class="small">Alice chose ${[...encoder].join(' then ')}. ${step>=4?'Bob holds both wires.':''}</p>`:''}
    ${step===1||step===4?'<p class="small">CNOT flips target q1 where control q0 is 1.</p>':''}
    <div class="row actions">
      ${result?'<button class="gate" id="ckDense">Checkpoint quiz</button>':`<button class="gate" id="dNext">${next[step]}</button>`}
      ${step===5?'<button id="skip">Skip H</button>':''}
      <button id="back" ${step?'':'disabled'}>Previous step</button>
      <button id="dReset">Reset</button>
    </div>
  </section>`;
  const find=s=>root.querySelector(s);
  function update(changes,focus='#dNext'){
    Object.assign(dense,changes);
    renderDense(root,checkpoint,stage);
    find(focus).focus();
    document.querySelector('#announce').textContent=find('#denseStatus').textContent;
  }
  const reset={step:0,skip:false,result:null,encoder:'I'};
  find('#dsel').onchange=e=>update({...reset,message:e.target.value},'#dsel');
  find('#dReset').onclick=()=>update(reset);
  find('#back').onclick=()=>update(result?{result:null}:{step:step-1,skip:false});
  if(step===2) find('#encoder').onchange=e=>{dense.encoder=e.target.value;};
  if(step===5) find('#skip').onclick=()=>update({skip:true,step:6});
  if(result) find('#ckDense').onclick=()=>checkpoint('dense');
  else find('#dNext').onclick=()=>{
    if(step===6) update({result:measure(state,[0,1])},'#ckDense');
    else update({step:step+1},step===1?'#encoder':'#dNext');
  };
}
