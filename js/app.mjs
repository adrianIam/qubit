import {basis,prepare,gate as apply,equivalent,measure} from './physics.mjs';
import {pairSteps,denseSteps,teleportSteps,aliceResult,sequence,messages,operations} from './protocols.mjs';
import {glyph,ket,single,wires,predictionOptions} from './views.mjs';
import {CHECKPOINTS,QUIZ_BANK,ABOUT_HTML} from './content.mjs';

/* ---------- app shell ---------- */
const modes=[['play','Playground'],['bell','Bell states'],['dense','Superdense coding'],
  ['tel','Teleportation'],['quiz','Quiz'],['about','About']];
import {lessons} from './lessons.mjs';
import {welcome,guide,newProgress,reference} from './guide.mjs';
import {newExperiment,renderPlay} from './play.mjs';

const nav=document.querySelector('#nav'),main=document.querySelector('#main');
const progress=lessons.map(newProgress);
const lab=newExperiment();
let current='home', lessonIndex=null;
const dark=window.matchMedia('(prefers-color-scheme: dark)');
function theme(enabled){
  document.documentElement.dataset.theme=enabled?'dark':'light';
  document.querySelector('#theme').setAttribute('aria-pressed',enabled);
}
theme(dark.matches);
document.querySelector('#theme').onclick=()=>theme(document.documentElement.dataset.theme!=='dark');
document.querySelector('#home').onclick=()=>visit('home');
for(const [id,label] of modes){
  const b=document.createElement('button');
  b.textContent=label;
  b.dataset.id=id;
  b.onclick=()=>visit(id);
  nav.append(b);
}

function visit(tab,index=null){
  if(index!==null && index!==lessonIndex) Object.assign(lab,newExperiment());
  current=tab;
  lessonIndex=index;
  render();
  window.scrollTo(0,0);
  main.focus({preventScroll:true});
}

function start(i){visit(lessons[i].tab,i);}
function review(){
  const missed=lessons.map((l,i)=>progress[i].missed?
    `<button data-lesson="${i}">${i+1} · ${l.title}</button>`:'').join('');
  return missed?`<details><summary>Review missed concepts</summary>${missed}</details>`:'';
}

function render(){
  for(const button of nav.children){
    if(button.dataset.id===current) button.setAttribute('aria-current','page');
    else button.removeAttribute('aria-current');
  }
  main.innerHTML='';
  if(current==='home'){
    welcome(main,progress);
    main.querySelector('#explore').onclick=()=>visit('play');
  } else if(current==='quiz') renderQuiz(main);
  else if(current==='about') renderAbout(main);
  else {
    const guided=lessonIndex!==null;
    const selected=guided?lessonIndex:lessons.findIndex(l=>l.tab===current);
    main.innerHTML=`<div class="spread top"><h1>${modes.find(([id])=>id===current)[1]}</h1>
      ${selected<0?'':`<div class="row">
        ${guided?`<label>Lesson <select id="lessons">${lessons.map((l,i)=>`<option value="${i}" ${i===selected?'selected':''}>${i+1} · ${l.title}</option>`).join('')}</select></label>
        <button id="explore">Explore</button>`:`<button data-lesson="${selected}">Guided lessons →</button>`}
      </div>`}</div><div id="body"></div>${reference}${review()}`;
    const body=main.querySelector('#body');
    if(guided){
      main.querySelector('#lessons').onchange=e=>start(Number(e.target.value));
      main.querySelector('#explore').onclick=()=>visit(current);
      const refresh=(focus,message)=>{
        render();
        (focus?main.querySelector(focus):main).focus();
        if(!focus) window.scrollTo(0,0);
        if(message) document.querySelector('#announce').textContent=message;
      };
      guide(body,selected,progress[selected],refresh,()=>{
        if(selected+1<lessons.length) start(selected+1);
        else visit('quiz');
      });
    }
    const experiment=guided?body.querySelector('#experiment'):body;
    if(guided && [0,4].includes(progress[selected].step)){
      experiment.innerHTML=`<div class="grid promptArt">${glyph(basis(),120)}<p>Black · |0⟩</p>${glyph(basis(1,1),120)}<p>White · |1⟩</p></div>`;
    }else if(current==='play') renderPlay(experiment,lab,guided,()=>{progress[selected].missed=true;});
    else ({bell:renderBell,dense:renderDense,tel:renderTel})[current](experiment);
  }
  main.querySelectorAll('[data-lesson]').forEach(b=>b.onclick=()=>start(Number(b.dataset.lesson)));
}

function markAnswers(buttons,correct,selected){
  buttons.forEach((button,i)=>{
    if(i===correct) button.classList.add('correct');
    else if(i===selected) button.classList.add('wrong');
    button.disabled=true;
  });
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
