import {basis,prepare,cx} from './physics.mjs';
import {glyph} from './views.mjs';
import {messages,operations} from './protocols.mjs';
import {lessons} from './lessons.mjs';

const legendItems=[
  [glyph(basis(),38),'Black · |0⟩','Say “ket zero”. The usual detector gives 0 every time.'],
  [glyph(basis(1,1),38),'White · |1⟩','Say “ket one”. The usual detector gives 1 every time.'],
  [glyph(prepare(.5),38),'Split circle','Both bits are possible. Read the labelled bars for their chances, even when the split looks equal.'],
  [glyph(prepare(.5,cx(-1)),38),'Relative sign','A sign tracks phase. It can affect the next operation.'],
  ['<b class="square">X</b>','Gate','An operation on a wire. Read the squares from left to right.'],
  ['<b class="square">M</b>','Meter','A measurement records one result.']
];

export const legend=`<div class="legend">${legendItems.map(([icon,title,text])=>`<div>${icon}
  <div><strong>${title}</strong><p>${text}</p></div></div>`).join('')}</div>`;

const intro=`<p>A <b>bit</b> is a value, 0 or 1. A <b>qubit</b> is a quantum system with two basis states. A basis is a set of reference states a measurement can tell apart with certainty. Our first detector setting is called the <b>Z basis</b>.</p>
<p>A circle summarises predictions. A detector gives one result at a time. When two qubits are linked, read the pair display to see how their results fit together.</p>`;
export const reference=`<details class="reference"><summary>How to read the circles</summary>${intro}${legend}</details>`;

export function welcome(m,progress){
  m.innerHTML=`<section class="hero"><div>
    <span class="eyebrow"><i></i> Interactive physics lab</span>
    <h1>Explore quantum computing,<br><em>one circle at a time.</em></h1>
    <p>Prepare a qubit, change it and measure it. Can you predict what the detector will say?</p>
    <div class="row"><button class="gate" data-lesson="0">Start here <span aria-hidden="true">→</span></button>
    <button id="explore">Explore</button></div>
    <div class="small routeNote">Choose a guided lesson or explore freely without scoring.</div>
  </div>
  <figure class="grid">
    <svg viewBox="0 0 480 330" role="img" aria-label="A split circle with an equal chance of reading zero or one">
      <g fill="none" stroke="currentColor" opacity=".42">
        <circle cx="240" cy="163" r="140" stroke-dasharray="3 6"/>
        <path d="M240 8v310M77 163h326M92 157v12m296 0v-12M234 16h12m-12 294h12"/>
      </g>
      <g transform="translate(121 44) scale(2.38)">${glyph(prepare(.5),100)}</g>
      <g stroke="var(--accent)" fill="none" stroke-width="2"><path d="M181 118l-53-53H35M300 208l53 53h92"/>
        <g fill="var(--accent)"><circle cx="181" cy="118" r="4"/><circle cx="300" cy="208" r="4"/></g></g>
      <g fill="currentColor" font-size="16" font-weight="600"><text x="35" y="53">0 · 50%</text><text x="445" y="287" text-anchor="end">1 · 50%</text></g>
    </svg>
  </figure></section>
  <section class="reading"><h2>Reading the circles</h2>${legend}
  <details><summary>What is a qubit?</summary>${intro}</details></section>
  <section class="path"><h2>Guided experiments</h2>${lessons.map((l,i)=>`<button data-lesson="${i}"><span class="eyebrow">0${i+1}</span>${l.title}<span>${progress[i].complete?'<span class="sr">Lesson completed</span>✓':'→'}</span></button>`).join('')}</section>`;
}

export function promptArt(index){
  const examples=[
    [[basis(),'Black · |0⟩'],[basis(1,1),'White · |1⟩']],
    [[prepare(.5),'Plus · |+⟩']],
    [[prepare(.5),'Plus · |+⟩'],[prepare(.5,cx(-1)),'Minus · |−⟩']],
    [[prepare(.5),'Alice · q0'],[prepare(.5),'Bob · q1']],
    [[prepare(.5),'Alice · q0'],[prepare(.5),'Bob · q1']],
    [[prepare(.5),'Alice · q1'],[prepare(.5),'Bob · q2']]
  ];
  return `<div class="grid promptArt">${examples[index].map(([state,label])=>
    `<div class="glyphwrap">${glyph(state,110)}<p>${label}</p></div>`).join('')}
    ${index>=3?'<p class="small">Local chances only · a split here need not mean a pure plus state.</p>':''}</div>`;
}

const stages=['Predict','Try','Explain','Check','Challenge'];
export const newProgress=()=>({stage:'Predict',answers:{},missed:false,complete:false,compared:false});
export const questionFor=(lesson,stage)=>stage==='Predict'?lesson.predict:stage==='Check'?lesson.check:null;

function hint(text){
  return `<details class="hint"><summary>Show hint</summary>${paragraphs(text.split('\n\n'))}</details>`;
}

function maths(parts){
  return `<details class="maths"><summary>Show the maths</summary>${parts.map(part=>{
    if(part.formula){
      // Keep fractions intact on small screens. The text also works offline without typesetting.
      const terms=part.formula.split(' = ').map((term,i)=>`<span>${i?'= ':''}${term}</span>`);
      return `<p class="formula" role="math" aria-label="${part.spoken}">${terms.join(' ')}</p>`;
    }
    if(part.summary) return `<details><summary>${part.summary}</summary><p>${part.text}</p></details>`;
    return `<p>${part}</p>`;
  }).join('')}</details>`;
}

function operationGuide(encoding){
  return `<table class="operations">
    <caption>${encoding?'Encoder guide':'General corrections'} · time order</caption>
    <thead><tr><th>${encoding?'Message':'Alice’s bits'}</th><th>${encoding?'Alice on q0':'Bob on q2'}</th></tr></thead>
    <tbody>${messages.map((bits,i)=>`<tr><th scope="row">${bits}</th><td>${[...operations[i]].join(' then ')}</td></tr>`).join('')}</tbody>
  </table>`;
}

const paragraphs=lines=>lines.map(text=>`<p>${text}</p>`).join('');
const instructions=steps=>`<ol>${steps.map(text=>`<li>${text}</li>`).join('')}</ol>`;

function questionView(lesson,question,choice){
  const answered=choice!==undefined;
  const circles=question.circles?[basis(),basis(1,1),prepare(.5)]:null;
  const choices=question.choices.map((opt,i)=>{
    const mark=!answered?'':i===question.answer?'correct':i===choice?'wrong':'';
    const icon=circles?glyph(circles[i],32):'';
    return `<button class="qopt ${mark}" ${answered?'disabled':''}>${icon}${opt}</button>`;
  }).join('');
  const feedback=`${choice===question.answer?'Correct.':'Not quite.'} ${question.reason}`;
  return `${paragraphs(question.prompt.split('\n\n'))}${choices}
    ${!answered && question.hint?hint(question.hint):''}
    ${answered?`<p class="pred">${feedback}</p>
      ${lesson.encoderGuide && question===lesson.predict?operationGuide(true):''}
      <button id="retry">Try again</button>`:''}`;
}

function investigation(lesson,stage){
  if(stage==='Try') return `
    ${lesson.tryIntro?`<p>${lesson.tryIntro}</p>`:''}
    ${lesson.rounds.map(({title,steps})=>`${title?`<h3>${title}</h3>`:''}${instructions(steps)}`).join('')}
    ${lesson.encoderGuide?operationGuide(true):''}
    ${hint(lesson.tryHint)}`;
  if(stage==='Explain') return `
    ${paragraphs(lesson.explain)}
    ${lesson.correctionGuide?`${operationGuide(false)}
      <p>A correction that works on one input may fail on another. For 11, reversing the order changes only a common sign.</p>
      <p class="small">For more practice, inspect all four results with different inputs.</p>`:''}
    ${maths(lesson.maths)}`;
  const task=lesson.challenge;
  return `<h3>${task.title}</h3>${task.intro?`<p>${task.intro}</p>`:''}
    ${instructions(task.steps)}${hint(task.hint)}
    <button id="compare" aria-expanded="false" aria-controls="solution">Compare my findings</button>
    <div class="pred" id="solution" hidden></div>`;
}

function challengeStatus(record){
  if(record.compared) return 'Reviewed';
  if(record.complete) return 'Skipped';
  return record.stage==='Challenge'?'In progress':'Pending';
}

export function guide(m,index,record,refresh,advance){
  const lesson=lessons[index];
  const {stage,answers}=record;
  const position=stages.indexOf(stage);
  const question=questionFor(lesson,stage);
  const choice=answers[stage];
  const nextLabel=stage==='Challenge'?(index===lessons.length-1?'Finish':'Next lesson'):question?'Continue':'Next';
  m.innerHTML=`<div class="lab">
    <section class="card lesson" id="instructions" tabindex="-1" aria-labelledby="lessonTitle">
      <div class="eyebrow">Step ${position+1} of ${stages.length} · ${stage}</div>
      <h2 id="lessonTitle">${lesson.title}</h2>
      ${stage==='Predict'?`<p class="small">${lesson.goal}</p>`:''}
      ${question?questionView(lesson,question,choice):investigation(lesson,stage)}
      ${question?'':'<a class="jump" href="#experiment">Go to experiment ↓</a>'}
      <div class="spread actions"><button id="prev" ${position?'':'disabled'}>Previous</button>
        <button id="next" class="gate" ${question && choice===undefined?'disabled':''}>${nextLabel}</button></div>
      <div class="small">Challenge · <span id="challengeStatus">${challengeStatus(record)}</span></div>
    </section>
    <div class="activity"><div id="experiment" tabindex="-1"></div>
      ${question?'':'<a class="jump" href="#instructions">Back to instructions ↑</a>'}</div>
  </div>`;
  if(question){
    m.querySelectorAll('.qopt').forEach((button,i)=>button.onclick=()=>{
      answers[stage]=i;
      if(stage==='Check' && i!==question.answer) record.missed=true;
      refresh('#next',question.reason);
    });
    if(choice!==undefined) m.querySelector('#retry').onclick=()=>{delete answers[stage];refresh('.qopt');};
  }
  if(stage==='Challenge'){
    const compare=m.querySelector('#compare'),solution=m.querySelector('#solution');
    compare.onclick=()=>{
      record.compared=true;
      m.querySelector('#challengeStatus').textContent=challengeStatus(record);
      solution.hidden=!solution.hidden;
      compare.setAttribute('aria-expanded',String(!solution.hidden));
      if(!solution.hidden) solution.innerHTML=paragraphs(lesson.challenge.solution);
    };
  }
  m.querySelector('#prev').onclick=()=>{record.stage=stages[position-1];refresh();};
  m.querySelector('#next').onclick=()=>{
    if(stage==='Challenge'){record.complete=true;advance();}
    else {record.stage=stages[position+1];refresh();}
  };
}
