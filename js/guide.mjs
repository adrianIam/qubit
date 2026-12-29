import {basis,prepare,cx} from './physics.mjs';
import {glyph} from './views.mjs';
import {lessons} from './lessons.mjs';

const legendItems=[
  [glyph(basis(),38),'Black · |0⟩','Say “ket zero”. A Z reading gives 0 every time.'],
  [glyph(basis(1,1),38),'White · |1⟩','Say “ket one”. A Z reading gives 1 every time.'],
  [glyph(prepare(.5),38),'Split circle','Both bits are possible. Read their chances from the bars.'],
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
  <section class="path"><h2>Guided experiments</h2>${lessons.map((l,i)=>`<button data-lesson="${i}"><span class="eyebrow">0${i+1}</span>${l.title}<span>${progress[i].complete?'✓':'→'}</span></button>`).join('')}</section>`;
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
    ${index>=3?'<p class="small">Local chances only</p>':''}</div>`;
}

const stages=['Predict','Try','Explain','Challenge','Check'];
export const newProgress=()=>({step:0,answers:{},missed:false,complete:false,compared:false});

export function guide(m,index,record,refresh,advance){
  const lesson=lessons[index];
  const {step,answers}=record;
  const question=step===0?lesson.predict:step===4?lesson.check:null;
  const choice=answers[step], answered=choice!==undefined;
  const prompt=question?`<p>${question[0]}</p>${question[1].map((opt,i)=>
    `<button class="qopt" ${answered?'disabled':''}>${opt}</button>`).join('')}
    ${step===0&&!answered?`<details><summary>Show hint</summary><p>${lesson.hint}</p></details>`:''}
    ${answered?`<p role="status" class="pred">${choice===question[2]?'Correct.':'Not quite.'} ${question[3]}</p>
    <button id="retry">Try again</button>`:''}`:'';
  const challenge=`<h3>${lesson.challenge}</h3><p>${lesson.task}</p>
    ${record.compared?`<p class="pred">${lesson.key}</p>`:'<button id="compare">Compare my findings</button>'}`;
  const instructions=[
    prompt,
    `<ol>${lesson.steps.map(t=>`<li>${t}</li>`).join('')}</ol><details><summary>Show hint</summary><p>${lesson.hint}</p></details>`,
    `<p>${lesson.explain}</p><details><summary>Show the maths</summary><p>${lesson.maths}</p></details>`,
    challenge,prompt
  ];
  m.innerHTML=`<div class="lab"><section class="card lesson">
    <div class="eyebrow">Step ${step+1} of 5 · ${stages[step]}</div>
    <h2>${lesson.title}</h2><p class="small">${lesson.goal}</p>
    ${instructions[step]}
    <div class="spread actions"><button id="prev" ${step?'':'disabled'}>Previous</button>
      <button id="next" class="gate" ${question&&!answered?'disabled':''}>${question?(step===4&&index===lessons.length-1?'Finish':'Continue'):'Next'}</button></div>
    <div class="small">Challenge · ${record.compared?'Reviewed':step===3?'In progress':'Pending'}</div>
    </section><div id="experiment"></div></div>`;
  if(question){
    const buttons=m.querySelectorAll('.qopt');
    buttons.forEach((button,i)=>{
      if(answered){
        if(i===question[2]) button.classList.add('correct');
        else if(i===choice) button.classList.add('wrong');
      }
      button.onclick=()=>{
        answers[step]=i;
        if(i!==question[2]) record.missed=true;
        refresh('#next',question[3]);
      };
    });
    if(answered) m.querySelector('#retry').onclick=()=>{delete answers[step];refresh('.qopt');};
  }
  if(step===3&&!record.compared) m.querySelector('#compare').onclick=()=>{record.compared=true;refresh('#next',lesson.key);};
  m.querySelector('#prev').onclick=()=>{record.step--;refresh();};
  m.querySelector('#next').onclick=()=>{
    if(step===4){record.complete=true;advance();}
    else {record.step++;refresh();}
  };
}
