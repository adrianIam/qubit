import {basis,prepare,gate as apply,equivalent,measure} from './physics.mjs';
import {pairSteps,denseSteps,teleportSteps,aliceResult,sequence,messages,operations} from './protocols.mjs';
import {glyph,ket,single,wires,predictionOptions} from './views.mjs';
import {CHECKPOINTS,QUIZ_BANK,ABOUT_HTML} from './content.mjs';

/* ---------- app shell ---------- */
const modes=[['play','Playground'],['bell','Bell states'],['dense','Superdense coding'],
  ['tel','Teleportation'],['quiz','Quiz'],['about','About']];
let current='play';
const nav=document.getElementById('nav');
modes.forEach(([id,label])=>{
  const b=document.createElement('button'); b.textContent=label; b.onclick=()=>{current=id;render();};
  b.dataset.id=id; nav.appendChild(b);
});
function setActiveNav(){[...nav.children].forEach(b=>b.classList.toggle('active',b.dataset.id===current));}
function render(){ setActiveNav(); const m=document.getElementById('main'); m.innerHTML='';
  ({play:renderPlay,bell:renderBell,dense:renderDense,tel:renderTel,quiz:renderQuiz,about:renderAbout})[current](m); }

function markAnswers(buttons,correct,selected){
  buttons.forEach((button,i)=>{
    if(i===correct) button.classList.add('correct');
    else if(i===selected) button.classList.add('wrong');
    button.disabled=true;
  });
}
let playState=basis();
function renderPlay(m){

  m.innerHTML=`
  <div class="card center">
    ${single(playState,140)}
    <div class="row" style="margin-top:.8em">
      <button class="ghost" id="toZero">Reset to |0\u27E9</button>
      <button class="ghost" id="toOne">Reset to |1\u27E9</button>
    </div>
    <hr class="divider">
    <div class="row" id="gateRow">
      ${['H','X','Y','Z','I'].map(gt=>`<button class="gate" data-g="${gt}">${gt}</button>`).join('')}
    </div>
    <div id="predictSlot"></div>
    <p class="mininote">Gates transform the qubit's current amplitudes and compose. Predict each result before you see it and try chaining several gates in a row!</p>
  </div>`;
  document.getElementById('toZero').onclick=()=>{playState=basis();render();};
  document.getElementById('toOne').onclick=()=>{playState=basis(1,1);render();};
  m.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>predictGate(b.dataset.g));
}
function predictGate(gate){
  const correct=apply(playState,gate);
  const options=predictionOptions(playState,gate);
  const slot=document.getElementById('predictSlot');
  slot.innerHTML=`<div class="pred"><p class="narr">Predict: what does <b>${gate}</b> produce from the current state?</p>
    <div class="opts">${options.map((o,i)=>`<button class="opt">${glyph(o,70)}</button>`).join('')}</div>
    <div role="status" id="predFeedback" class="mininote"></div></div>`;
  slot.querySelectorAll('.opt').forEach((el,i)=>{
    el.onclick=()=>{
      const chosen=options[i], isRight=equivalent(chosen,correct);
      markAnswers(slot.querySelectorAll('.opt'),options.findIndex(s=>equivalent(s,correct)),i);
      const info=slot.querySelector('#predFeedback');
      info.innerHTML=`${isRight?'Correct.':'Not quite.'} You chose ${ket(chosen)}. Applying ${gate} gives ${ket(correct)}.
        <button class="gate" id="apply">Continue</button>`;
      info.querySelector('button').onclick=()=>{playState=correct; render();document.querySelector('[data-g='+gate+']').focus();};
      info.querySelector('button').focus();
    };
  });
  slot.querySelector('.opt').focus();
}

/* ---------- BELL STATES ---------- */
let bellType='Phi+', bellStep=0, bellMeasured=null;
function renderBell(m){
  const steps=pairSteps(bellType),s=steps[bellStep];
  m.innerHTML=`<div class="card center">
    <div class="row">
      <label class="small">Bell state:
        <select id="bsel">
          <option value="Phi+" ${bellType==='Phi+'?'selected':''}>\u03A6+ = (|00\u27E9+|11\u27E9)/\u221A2</option>
          <option value="Psi+" ${bellType==='Psi+'?'selected':''}>\u03A8+ = (|01\u27E9+|10\u27E9)/\u221A2</option>
        </select>
      </label>
    </div>
    ${wires(bellMeasured?.state??s.state,['Alice / q0','Bob / q1'])}
    <p>${bellMeasured?'Two definite bits. Measure again to check.':s.text}</p>
    <div class="row">
      <button class="gate" id="nextStep" ${bellStep>=steps.length-1?'disabled':''}>Next step</button>
      <button class="ghost" id="measureBtn" ${bellStep<steps.length-1?'disabled':''}>Measure</button>
      <button class="ghost" id="resetBell">Reset</button>
      ${bellMeasured?'<button class="ghost" id="prepare">Prepare another pair</button>':''}
    </div>
    ${bellMeasured? `<p class="narr"><b>Measured:</b> q0=${bellMeasured.bits[0]}, q1=${bellMeasured.bits[1]} \u2014 correlated exactly as ${bellType==='Phi+'?'\u03A6+':'\u03A8+'} predicts.</p>`:''}
    ${bellStep>=steps.length-1? `<button class="ghost" id="ckBell">Checkpoint quiz</button>`:''}
  </div>`;
  document.getElementById('bsel').onchange=e=>{bellType=e.target.value;bellStep=0;bellMeasured=null;render();};
  document.getElementById('nextStep').onclick=()=>{bellStep++;render();};
  document.getElementById('resetBell').onclick=()=>{bellStep=0;bellMeasured=null;render();};
  document.getElementById('measureBtn').onclick=()=>{
    if(bellMeasured) return;
    bellMeasured=measure(s.state,[0,1]); render();
  };
  if(bellMeasured) m.querySelector('#prepare').onclick=()=>{bellMeasured=null;render();};
  const ck=document.getElementById('ckBell'); if(ck) ck.onclick=()=>openCheckpoint('bell');
}

/* ---------- SUPERDENSE CODING ---------- */
let denseMsg='00', denseStep=0, decoded=null;
function renderDense(m){
  const steps=denseSteps(operations[messages.indexOf(denseMsg)]);
  const s=steps[denseStep];
  m.innerHTML=`<div class="card center"><label>Message
    <select id="dsel">${messages.map(v=>`<option ${v===denseMsg?'selected':''}>${v}</option>`).join('')}</select></label>
    ${wires(decoded?.state??s.state,[denseStep<4?'Alice / q0':'Bob / q0','Bob / q1'])}
    <p>${decoded?'Measured '+decoded.bits:s.text}</p>
    ${decoded?'<button id="ckDense" class="ghost">Checkpoint quiz</button>':
    `<button id="dNext" class="gate">${denseStep===6?'Measure both':'Next step'}</button>`}
    <button class="ghost" id="dReset">Reset</button></div>`;
  function reset(){denseStep=0;decoded=null;render();}
  m.querySelector('#dsel').onchange=e=>{denseMsg=e.target.value;reset();};
  m.querySelector('#dReset').onclick=reset;
  if(decoded) m.querySelector('#ckDense').onclick=()=>openCheckpoint('dense');
  else m.querySelector('#dNext').onclick=()=>{
    if(denseStep===6) decoded=measure(s.state,[0,1]);
    else denseStep++;
    render();
  };
}

let telStep=0, telRatio=.75, telOutcome=null;
function renderTel(m){
  const input=prepare(telRatio), s=teleportSteps(input)[telStep];
  m.innerHTML=`<div class="card center">
    ${telStep===0?`<label>P(0) <input type="range" id="telSlider" value="${telRatio*100}"></label>
    <div id="record">${single(input)}</div>`:wires(telOutcome?.state??s,['Alice / q0','Alice / q1','Bob / q2'])}
    <p>${['Prepare the input.','H on q1, then CNOT with control q1 and target q2.','CNOT with control q0 and target q1.','H on q0. Inspect a possible result for Alice.'][telStep]}</p>
    ${telStep<3?'<button class="gate" id="telNext">Next step</button>':
      messages.map(v=>`<button class="gate" data-out="${v}">${v}</button>`).join('')}
    <button class="ghost" id="telReset">Reset</button>
    ${telOutcome?`<p>Bob applies ${[...operations[telOutcome.outcome]].join(' then ')}.</p>
      ${single(sequence(telOutcome.bob,operations[telOutcome.outcome]))}
      <button id="ckTel" class="ghost">Checkpoint quiz</button>`:''}</div>`;
  m.querySelector('#telReset').onclick=()=>{telStep=0;telOutcome=null;render();};
  if(!telStep) m.querySelector('#telSlider').oninput=e=>{
    telRatio=e.target.value/100;
    m.querySelector('#record').innerHTML=single(prepare(telRatio));
  };
  if(telStep<3) m.querySelector('#telNext').onclick=()=>{telStep++;render();};
  m.querySelectorAll('[data-out]').forEach(b=>b.onclick=()=>{telOutcome=aliceResult(s,Number.parseInt(b.dataset.out,2));render();});
  if(telOutcome) m.querySelector('#ckTel').onclick=()=>openCheckpoint('tel');
}

/* ---------- CHECKPOINT QUIZZES ---------- */
function openCheckpoint(key){
  let i=0, score=0; const qs=CHECKPOINTS[key];
  const opener=document.activeElement;
  const box=document.createElement('dialog');
  box.className='modal';
  box.setAttribute('aria-labelledby','questionTitle');
  document.getElementById('modalRoot').append(box);
  box.onclose=()=>{box.remove();opener.focus();};
  function show(){
    const q=qs[i];
    box.innerHTML=`<button class="ghost" id="mClose">Close</button>
      <h3 tabindex="-1" id="questionTitle">Checkpoint ${q?(i+1)+'/'+qs.length:'complete'}</h3>
      ${q?`<p>${q.q}</p>
      ${q.opts.map(o=>`<button class="qopt">${o}</button>`).join('')}
      <p id="qexpl" role="status"></p>
      <button class="gate hidden" id="qNext">Next</button>`:`<p>Score <b>${score}/${qs.length}</b></p>`}`;
    box.querySelector('#mClose').onclick=()=>box.close();
    if(!box.open) box.showModal();
    box.querySelector('#questionTitle').focus();
    if(!q) return;
    const buttons=box.querySelectorAll('.qopt'),next=box.querySelector('#qNext');
    buttons.forEach((b,idx)=>b.onclick=()=>{
      markAnswers(buttons,q.c,idx);
      if(idx===q.c) score++;
      box.querySelector('#qexpl').textContent=(idx===q.c?'Correct. ':'Not quite. ')+q.ex;
      next.classList.remove('hidden');
      next.focus();
    });
    next.onclick=()=>{i++;show();};
  }
  show();
}

/* ---------- STANDALONE QUIZ TAB ---------- */
let quizIdx=0;
const answers=new Map();
function renderQuiz(m){
  const quizScore=QUIZ_BANK.filter((q,id)=>answers.get(id)===q.c).length;
  if(quizIdx>=QUIZ_BANK.length){
    m.innerHTML=`<div class="card center"><h3>Quiz complete</h3><p class="narr">Final score: <span class="score">${quizScore}/${QUIZ_BANK.length}</span></p>
      <button class="gate" id="quizRestart">Restart quiz</button></div>`;
    document.getElementById('quizRestart').onclick=()=>{quizIdx=0;answers.clear();render();};
    return;
  }
  const q=QUIZ_BANK[quizIdx];
  m.innerHTML=`<div class="card">
    <p class="small">Question ${quizIdx+1} of ${QUIZ_BANK.length} &middot; score so far: ${quizScore}</p>
    <p class="narr">${q.q}</p>
    ${q.visual?`<div class="opts">${q.opts.map((o,i)=>`<button class="opt qzopt" data-i="${i}">${glyph(o,80)}</button>`).join('')}</div>`
      :`<div id="qzopts">${q.opts.map((o,i)=>`<button class="qopt qzopt" data-i="${i}">${o}</button>`).join('')}</div>`}
    <div role="status" id="qzExpl" class="expl"></div>
    <button class="ghost hidden" id="qzNext">Next question</button>
  </div>`;
  const options=m.querySelectorAll('.qzopt'),next=m.querySelector('#qzNext');
  if(answers.has(quizIdx)){
    const chosen=answers.get(quizIdx);
    markAnswers(options,q.c,chosen);
    m.querySelector('#qzExpl').textContent=(chosen===q.c?'Correct. ':'Not quite. ')+q.ex;
    next.classList.remove('hidden');
  } else options.forEach((el,i)=>el.onclick=()=>{
    answers.set(quizIdx,i);
    render();
    m.querySelector('#qzNext').focus();
  });
  next.onclick=()=>{quizIdx++;render();m.querySelector('.qzopt,#quizRestart').focus();};
}

/* ---------- ABOUT ---------- */
function renderAbout(m){
  m.innerHTML = `<div class="card">${ABOUT_HTML}</div>`;
  if(window.MathJax && MathJax.typesetPromise) MathJax.typesetPromise([m]);
}

render();
