import {exitTicket} from './ticket.mjs';
import {glyph} from './views.mjs';
import {renderBell,renderDense} from './pairs.mjs';
import {renderTel} from './teleport.mjs';
import {CHECKPOINTS,QUIZ_BANK,ABOUT_HTML} from './content.mjs';
import {lessons} from './lessons.mjs';
import {welcome,guide,newProgress,questionFor,reference,promptArt} from './guide.mjs';
import {newExperiment,renderPlay} from './play.mjs';

/* ---------- app shell ---------- */
const modes=[['play','Playground'],['bell','Bell states'],['dense','Superdense coding'],
  ['tel','Teleportation'],['quiz','Quiz'],['about','About']];
const nav=document.querySelector('#nav'),main=document.querySelector('#main');
const progress=lessons.map(newProgress);
const labs=lessons.map(lesson=>lesson.tab==='play'?newExperiment():null);
const freePlay=newExperiment();
const interferenceRuns={}; // Completed observations survive resetting the circuit.
let lastPlay=0;
let current='home', lessonIndex=null;
// Holding Enter on a prediction must not immediately activate Continue.
document.addEventListener('keydown',event=>{
  if(event.repeat && event.key==='Enter' && event.target.matches('button')) event.preventDefault();
});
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
  if(tab==='play' && index!==null) lastPlay=index;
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
  return missed?`<details class="review"><summary>Review missed concepts</summary>${missed}</details>`:'';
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
  } else if(current==='quiz'){
    main.innerHTML='<div class="top"><h1>Quiz</h1></div><div id="questions"></div><div id="assessment"></div>'+review();
    renderQuiz(main.querySelector('#questions'));
    exitTicket(main.querySelector('#assessment'));
    main.insertAdjacentHTML('beforeend',`<section class="card"><h2>Checkpoint quizzes</h2>
      <div class="row">${modes.filter(([id])=>CHECKPOINTS[id]).map(([id,name])=>
        `<button data-check="${id}">${name}</button>`).join('')}</div></section>`);
    main.querySelectorAll('[data-check]').forEach(b=>b.onclick=()=>openCheckpoint(b.dataset.check));
  } else if(current==='about') renderAbout(main);
  else {
    const guided=lessonIndex!==null;
    const selected=lessonIndex??(current==='play'?lastPlay:lessons.findIndex(l=>l.tab===current));
    const stage=guided?progress[selected].stage:null;
    main.innerHTML=`<div class="spread top"><h1>${modes.find(([id])=>id===current)[1]}</h1>
      <div class="row">
        ${guided?`<label>Lesson <select id="lessons">${lessons.map((l,i)=>`<option value="${i}" ${i===selected?'selected':''}>${i+1} · ${l.title}</option>`).join('')}</select></label>
        <button id="explore">Explore</button>`:`<button data-lesson="${selected}">Guided lessons →</button>`}
      </div></div><div id="body"></div>${reference}${review()}`;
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
        else {
          visit('quiz');
          main.querySelector('#ticket').open=true;
          main.querySelector('#ticket summary').focus();
        }
      });
    }
    const experiment=guided?body.querySelector('#experiment'):body;
    if(questionFor(lessons[selected],stage)){
      experiment.innerHTML=promptArt(selected);
    }else if(current==='play'){
      const compare=lessons[selected].compareInterference && (stage==='Try'||stage==='Explain');
      renderPlay(experiment,guided?labs[selected]:freePlay,guided,()=>{progress[selected].missed=true;},
        compare?interferenceRuns:null);
    }
    else ({bell:renderBell,dense:renderDense,tel:renderTel})[current](experiment,openCheckpoint,stage);
  }
  main.querySelectorAll('[data-lesson]').forEach(b=>b.onclick=()=>{
    const index=Number(b.dataset.lesson);
    if(b.closest('#questions,#assessment,.review')) progress[index].stage='Try';
    start(index);
  });
}

function markAnswers(buttons,correct,selected){
  buttons.forEach((button,i)=>{
    if(i===correct) button.classList.add('correct');
    else if(i===selected) button.classList.add('wrong');
    button.disabled=true;
  });
}
/* ---------- CHECKPOINT QUIZZES ---------- */
function openCheckpoint(key){
  let i=0, score=0; const qs=CHECKPOINTS[key];
  const opener=document.activeElement;
  const box=document.createElement('dialog');
  box.className='modal';
  box.setAttribute('aria-labelledby','questionTitle');
  document.getElementById('modalRoot').append(box);
  box.onclose=()=>{
    box.remove();
    if(document.activeElement===document.body) opener.focus();
  };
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

function revisit(id){
  const index=QUIZ_BANK[id].lesson;
  return `<button data-lesson="${index}">Revisit lesson ${index+1} · ${lessons[index].title}</button>`;
}
function renderQuiz(m){
  const quizScore=QUIZ_BANK.filter((q,id)=>answers.get(id)===q.c).length;
  if(quizIdx>=QUIZ_BANK.length){
    const missed=QUIZ_BANK.map((q,id)=>answers.get(id)===q.c?'':`<li>${q.q}<p>${q.ex}</p>${revisit(id)}</li>`).join('');
    m.innerHTML=`<div class="card"><h3>Quiz complete</h3><p class="narr">Final score: <span class="score">${quizScore}/${QUIZ_BANK.length}</span></p>
      <button class="gate" id="quizRestart">Restart quiz</button>
      ${missed?'<h3>Review missed questions</h3><ul>'+missed+'</ul>':''}</div>`;
    document.getElementById('quizRestart').onclick=()=>{quizIdx=0;answers.clear();render();main.querySelector(".qzopt").focus();};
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
    if(chosen!==q.c) next.insertAdjacentHTML('afterend',revisit(quizIdx));
    next.classList.remove('hidden');
  } else options.forEach((el,i)=>el.onclick=()=>{
    answers.set(quizIdx,i);
    render();
    document.querySelector('#announce').textContent=main.querySelector('#qzExpl').textContent;
    main.querySelector('#qzNext').focus();
  });
  next.onclick=()=>{quizIdx++;render();main.querySelector('.qzopt,#quizRestart').focus();};
}

/* ---------- ABOUT ---------- */
function renderAbout(m){
  m.innerHTML = `<div class="card">${ABOUT_HTML}</div>`;
}

render();
