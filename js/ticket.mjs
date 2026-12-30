const prompts=[
  ['Why do H–H and H–Z–H on zero have different outcomes even though their bars agree just before the final H?',
    'H–H gives 0 and H–Z–H gives 1. The relative sign changes which contributions cancel at the final H.',2],
  ['A lab partner repeatedly measures one prepared qubit and reports 100 identical readings. What would you change to estimate the original probability?',
    'Run fresh trials. Repeat the preparation and gates before every reading, then compare percentages. The first measurement left a definite state, so immediate repeats cannot estimate the original probability.',1],
  ['Two detectors each report zero half the time. What further information would you ask for before describing their relationship?',
    'Ask for paired counts and both detector settings. Add 00 and 11 to count agreements. The local percentages alone cannot tell you how often the bits agree.',3]
];
const notes=prompts.map(()=>({answer:'',score:0}));

export function exitTicket(root){
  root.innerHTML=`<details class="card" id="ticket"><summary>Exit ticket · 6 points</summary>
    <p>Explain to a partner how identical probabilities can lead to different readings. Give one single-qubit and one pair example. Which operation or detector setting would you use to tell the preparations apart?</p>
    <p>Write your answers here or on paper. These notes last until you reload the page.</p>
    ${prompts.map(([question,key,lesson],i)=>`<section>
      <label>${i+1}. ${question}<textarea rows="3"></textarea></label>
      <details><summary>Check my reasoning</summary><p>${key}</p>
      <label>Self-score <select><option>0</option><option>1</option><option>2</option></select> / 2</label>
      <button data-lesson="${lesson}">Revisit lesson ${lesson+1}</button></details>
    </section>`).join('')}
    <p>Allow one point for the prediction or procedure and one for a physical reason.</p>
    <b role="status"></b>
    <details><summary>Extension · Compare the protocols</summary>
    <p>What does each protocol use and transmit? Why can’t Bob learn the input before the message arrives? Why can’t Alice keep a perfect copy?</p>
    <details><summary>Compare explanations</summary><p>Both use a shared Bell pair. Superdense coding sends one qubit for two classical bits. Teleportation sends two classical bits to recover a quantum state. Bob’s local readings alone are random. Alice’s measurement removes the input.</p></details></details>
  </details>`;
  const update=()=>{root.querySelector('[role=status]').textContent='Self-score '+notes.reduce((n,r)=>n+r.score,0)+' / 6';};
  root.querySelectorAll('section').forEach((section,i)=>{
    const field=section.querySelector('textarea'),select=section.querySelector('select');
    field.value=notes[i].answer;
    field.oninput=()=>{notes[i].answer=field.value;};
    select.value=notes[i].score;
    select.onchange=()=>{notes[i].score=Number(select.value);update();};
  });
  update();
}
