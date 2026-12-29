// Pure state vectors in binary order. q0 is the most significant bit.
export const tolerance = 1e-9;
export const cx = (re, im=0) => ({re, im});
export const add = (a,b) => cx(a.re+b.re, a.im+b.im);
export const mul = (a,b) => cx(a.re*b.re-a.im*b.im, a.re*b.im+a.im*b.re);
export const mag2 = a => a.re*a.re+a.im*a.im;
export const scale = (a,k) => cx(k*a.re,k*a.im);
export const bits = (index,n) => index.toString(2).padStart(n,'0');

export function basis(n=1,index=0){
  if(![1,2,3].includes(n) || !Number.isInteger(index) || index<0 || index>=2**n)
    throw new RangeError('Invalid basis state');
  return Array.from({length:2**n},(_,i)=>cx(+(i===index)));
}

export function prepare(p,phase=cx(1)){
  if(!(0<=p && p<=1) || Math.abs(mag2(phase)-1)>tolerance)
    throw new RangeError('Expected a probability and a unit phase');
  return [cx(Math.sqrt(p)),scale(phase,Math.sqrt(1-p))];
}

function mask(state,wire){
  const n=Math.log2(state.length);
  if(![1,2,3].includes(n) || !Number.isInteger(wire) || wire<0 || wire>=n)
    throw new RangeError('Invalid wire');
  return 1 << (n-1-wire);
}

export function gate(state,name,wire=0){
  const bit=mask(state,wire);
  return state.map((a,i)=>{
    const b=state[i^bit], one=i&bit;
    switch(name){
      case 'I': return a;
      case 'X': return b;
      case 'Y': return mul(b,cx(0,one?1:-1));
      case 'Z': return one?scale(a,-1):a;
      case 'H': return scale(add(b,one?scale(a,-1):a),Math.SQRT1_2);
      default: throw new RangeError('Unknown gate');
    }
  });
}

export function cnot(state,control,target){
  if(control===target) throw new RangeError('Choose distinct wires');
  const c=mask(state,control), t=mask(state,target);
  return state.map((a,i)=>i&c?state[i^t]:a);
}

export function overlap(a,b){
  if(a.length!==b.length) return 0;
  return mag2(a.reduce((sum,z,i)=>add(sum,mul(cx(z.re,-z.im),b[i])),cx(0)));
}
// For normalised pure states this ignores exactly one shared phase.
export const equivalent = (a,b) => Math.abs(1-overlap(a,b))<=tolerance;

function projection(state,wires){
  if(!wires.length || new Set(wires).size!==wires.length)
    throw new RangeError('Choose distinct wires');
  const masks=wires.map(w=>mask(state,w));
  return i=>masks.reduce((out,m)=>2*out+Number(Boolean(i&m)),0);
}

export function probabilities(state,wires){
  if(!wires) return state.map(mag2);
  const index=projection(state,wires), result=Array(2**wires.length).fill(0);
  state.forEach((a,i)=>{result[index(i)]+=mag2(a);});
  return result;
}

export function sample(weights,random=Math.random){
  let draw=random()*weights.reduce((a,b)=>a+b,0);
  let last;
  for(let i=0;i<weights.length;i++){
    if(weights[i]>0) last=i;
    draw-=weights[i];
    if(draw<0) return i;
  }
  return last; // Floating-point roundoff at the upper edge.
}

export function inspect(state,wires,outcome){
  const probability=probabilities(state,wires)[outcome];
  if(!Number.isInteger(outcome) || !(probability>0)) throw new RangeError('Impossible result');
  const index=projection(state,wires);
  return {outcome, probability, bits:bits(outcome,wires.length),
    state:state.map((a,i)=>index(i)===outcome?scale(a,1/Math.sqrt(probability)):cx(0))};
}

export function measure(state,wires,random=Math.random){
  return inspect(state,wires,sample(probabilities(state,wires),random));
}
