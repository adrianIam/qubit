import {cx,mag2,mul,scale,probabilities,bits,equivalent,gate} from './physics.mjs';

export const number = value => String(+value.toFixed(4)).replace('-','−');
export const percent = value => number(100*value)+'%';
const visible = z => mag2(z)>1e-24;

function canonical(state){
  const z=state.find(visible);
  const factor=scale(cx(z.re,-z.im),1/Math.sqrt(mag2(z)));
  return state.map(a=>mul(a,factor));
}

function coefficient({re,im}){
  if(Math.abs(im)<1e-12) return Math.abs(re-1)<1e-12?'':Math.abs(re+1)<1e-12?'−':number(re);
  if(Math.abs(re)<1e-12) return coefficient(cx(im))+'i';
  return '('+number(re)+(im<0?'':' + ')+number(im)+'i)';
}

export function ket(state){
  const amplitudes=canonical(state);
  const count=amplitudes.filter(visible).length;
  const equal=count>1 && amplitudes.every(z=>!visible(z)||Math.abs(mag2(z)-1/count)<1e-12);
  let text='';
  amplitudes.forEach((z,i)=>{
    if(!visible(z)) return;
    let prefix=coefficient(equal?scale(z,Math.sqrt(count)):z);
    if(text) prefix=prefix.startsWith('−')?' − '+prefix.slice(1):' + '+prefix;
    text+=prefix+'|'+bits(i,Math.log2(state.length))+'⟩';
  });
  return equal?'('+text+')/'+(count===4?'2':'√'+count):text;
}

function phase(state){
  const [,z]=canonical(state);
  return coefficient(scale(z,1/Math.sqrt(mag2(z))));
}

export function circle(probs,size=110,state=null){
  const colour=probs[0]<1e-24?'white':probs[1]<1e-24?'black':null;
  const sign=!colour && state?phase(state):'';
  const schematic=!colour && Math.abs(probs[0]-probs[1])>1e-9;
  const label=colour?'Solid '+colour:'Black left, white right'+(sign?', '+sign.replace('−','minus ')+' on white':'')+
    (schematic?', schematic split. Read the bars for probabilities.':'');
  return `<svg class="circle" role="img" aria-label="${label}" width="${size}" height="${size}" viewBox="0 0 100 100">
    <circle cx="50" cy="50" r="48" fill="var(--${colour||'black'})"/>
    ${colour?'':'<path d="M50 2a48 48 0 0 1 0 96Z" fill="var(--white)"/>'}
    <circle cx="50" cy="50" r="48" fill="none" stroke="var(--ink)" stroke-width="1.7"/>
    ${sign?`<text x="72" y="58" font-size="${sign.length>2?6:26}" text-anchor="middle" fill="#111">${sign}</text>`:''}
  </svg>`;
}

export const glyph=(state,size)=>circle(probabilities(state),size,state);

export function bars(probs){
  return `<div class="bars">${probs.map((p,i)=>`<div><span>P(${bits(i,Math.log2(probs.length))})</span>
    <span class="track"><i style="width:${percent(p)}"></i></span><b>${percent(p)}</b></div>`).join('')}</div>`;
}

export function single(state,size=120,label=ket(state)){
  const probs=probabilities(state);
  const unequal=probs.every(p=>p>1e-9) && Math.abs(probs[0]-probs[1])>1e-9;
  return `<div class="glyphwrap">${glyph(state,size)}<div class="ket">${label}</div>
    ${unequal?'<span class="small">Schematic split · read the labelled bars</span>':''}
    ${bars(probs)}</div>`;
}

export function local(probs,label){
  return `<div class="glyphwrap">${circle(probs,94)}<b>${label}</b>${bars(probs)}</div>`;
}

export function wires(state,labels){
  return `<div class="row">${labels.map((label,i)=>local(probabilities(state,[i]),label)).join('')}</div>
    <p class="ket">${ket(state)}</p>`;
}

export function predictionOptions(state,name,random=Math.random){
  const choices=[gate(state,name)];
  for(const g of ['H','X','Z','I','Y']){
    const option=gate(state,g);
    if(!choices.some(s=>equivalent(s,option))) choices.push(option);
    if(choices.length===3) break;
  }
  for(let i=choices.length-1;i>0;i--){
    const j=Math.floor(random()*(i+1));
    [choices[i],choices[j]]=[choices[j],choices[i]];
  }
  return choices;
}

export function trialControls(n){
  return `<div class="row"><label>Trials <select id="size">${[1,10,100,1000].map(v=>
    `<option value="${v}" ${n===v?'selected':''}>${v.toLocaleString('en-US')}</option>`).join('')}</select></label>
    <button id="run">Run fresh trials</button></div>`;
}

export function histogram({n,counts,theory}){
  return `<table class="chart"><caption>${n} fresh ${n===1?'trial':'trials'}</caption>
    <thead><tr><th>Bits</th><th>Count</th><th>Frequency</th><th>Theory</th></tr></thead>
    <tbody>${counts.map((count,i)=>`<tr><th scope="row">${bits(i,Math.log2(counts.length))}</th><td>${count}</td>
      <td>${percent(count/n)}<span class="track"><i style="width:${percent(count/n)}"></i></span></td>
      <td>${percent(theory[i])}<span class="track theory"><i style="width:${percent(theory[i])}"></i></span></td></tr>`).join('')}</tbody></table>`;
}
