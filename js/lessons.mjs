// Prompts, optional hints and post-attempt material are intentionally separate.
export const lessons=[
  {
    tab:'play',title:'Can you reverse a change?',
    goal:'Read a circuit and predict a definite result.',
    predict:['Prepare black. The X gate exchanges black and white. What will you see after two X gates?',
      ['Solid black','Solid white','A split circle'],0,'The first flip changes black to white. The second flips it back.'],
    hint:'Read one square at a time. I leaves the state alone.',
    steps:['Reset to |0⟩. Apply X once. Record the circle and the two probability bars. P(0) means the chance of reading 0.',
      'Apply X again. Now reset, insert I between the two X gates and repeat.'],
    explain:'The first X turns |0⟩ into |1⟩. The next X returns it to |0⟩. I stands for identity, so inserting it changes neither prediction. Applying a gate can be reversible. A measurement plays a different role.',
    challenge:'Three gates, two solutions',
    task:'Starting from |1⟩, finish at |0⟩ with three gates drawn from X and I. Find two solutions. How many times must you use X?',
    key:'X, I, I and X, X, X both work. Any odd number of flips swaps the two states.',
    maths:'Applying X twice gives the identity, written X² = I. Any even number of flips restores the starting state.',
    check:['Starting at 1, apply X, I, X. What is the result?',['0','1','Uncertain'],1,'The two flips cancel. I preserves the intermediate state.']
  },
  {
    tab:'play',title:'One detector reading or a hundred experiments?',
    goal:'Distinguish a probability from a count and a fresh preparation from a repeated measurement.',
    predict:['Prepare |0⟩ and apply H, the Hadamard gate. It produces an equal superposition called plus, written |+⟩. Both bars read 50%. What can you predict?',
      ['One reading must be 0','Either bit is possible, with exactly five zeros in ten trials','Either bit is possible, and the count can vary'],2,
      'The bars describe chances. A batch could give six zeros and four ones.'],
    hint:'The first measurement prepares a definite result. Each fresh run starts before H.',
    steps:['Apply H to |0⟩. Choose Measure this qubit. Record the bit. Measure again without resetting.','Run 10, then 100, then 1,000 fresh trials. Record the fraction of zeros for each batch. Compare this frequency with the predicted probability.'],
    explain:'In this ideal experiment the second measurement repeats the first result. With fresh preparations each run has an equal chance of 0 or 1. Larger batches typically give frequencies closer to 50%, though any individual batch can move further away.',
    challenge:'Certain or fifty-fifty?',
    task:'Find a preparation that always gives 1 and one that gives approximately half ones over many trials. Describe your procedure so a classmate can repeat it.',
    key:'X on 0 gives 1 with certainty. H on 0 gives 1 with probability 1/2. Try both with 100 fresh trials.',
    maths:'A fully known preparation of a qubit with a state of its own has a pure state vector |ψ⟩ = a|0⟩ + b|1⟩. The symbol ψ (psi) names the state. The numbers a and b are amplitudes. Their squared magnitudes give P(0) = |a|² and P(1) = |b|², which sum to 1. For plus both amplitudes are 1/√2. Six zeros in ten trials give a frequency of 6/10 = 0.6.',
    check:['A first Z measurement gave 0. If nothing changes, what is the next Z reading?',['0','1','Equally likely'],0,'The first measurement left the qubit in the zero state. Resetting and applying H would be a different experiment.']
  },
  {
    tab:'play',title:'Can a sign change a detector reading?',
    goal:'Use interference to distinguish two states with identical Z probabilities.',
    predict:['H makes a split circle from black. What does a second H do in run A? In run B, insert a Z gate before the second H. It changes the sign of the |1⟩ contribution. Which readings do you expect?',
      ['Both give 0','A gives 0 and B gives 1','Both give 50/50 chances'],1,
      'H combines the contributions. A relative sign changes which ones cancel. Test both runs.'],
    hint:'Think of adding waves. Two equal contributions can add together or cancel. Look for the change that the bars alone miss.',
    steps:['Run A from |0⟩ with H, H. Run B from |0⟩ with H, Z, H. Use the Z gate here. The Z detector reads out a bit.',
      'Pause before the last H in each run. Record the signs and both bars. Leave the qubit unmeasured until the end.'],
    explain:'Run A gives 0. Run B gives 1. Z changes plus into minus, written |−⟩, by changing the sign of the |1⟩ contribution. This difference is a relative phase. Both bars stay at 50%. The last H combines the amplitudes. In A the contributions to 1 cancel. In B the contributions to 0 cancel. This is interference.',
    challenge:'Interrupt the circuit',
    task:'Turn black into white without X or Y. Then repeat H, H with a Z measurement between the H gates. Across many fresh runs, does the final result remain certain?',
    key:'H, Z, H solves the first task. The intermediate measurement leaves either |0⟩ or |1⟩. H applied to either gives equal Z probabilities. The final certainty is lost. Watching a simulator’s state diagram does not perform a measurement.',
    maths:'For input amplitudes a and b, H gives a′ = (a + b)/√2 and b′ = (a − b)/√2. Insert a = b = 1/√2, then a = 1/√2 and b = −1/√2. Which amplitude vanishes each time? A minus on the entire state is a global phase. It leaves every prediction unchanged.',
    check:['Which distinguishes plus from minus in one ideal trial?',['Measure Z directly','Apply H then measure Z','Apply X then measure Z'],1,'H turns the relative sign into a definite bit. Both other procedures give 50/50 statistics.']
  }
];
