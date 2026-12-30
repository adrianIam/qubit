import {generalCorrection} from './protocols.mjs';

// Keep optional help, feedback and solutions separate from the initial questions.
const yesNo=['Yes','No'];
const corrections=['I','X','Z'];
export const lessons=[
  {
    tab:'play', title:'Can you reverse a change?',
    goal:'Read a circuit and predict a definite result.',
    predict:{
      prompt:'The black circle is |0⟩ (say “ket zero”). White is |1⟩. A gate is an operation on the qubit. Read the circuit from left to right. X swaps these two states. Start at black. What will you see after two X gates?',
      circles:true, choices:['Solid black','Solid white','A split circle'], answer:0,
      hint:'Follow the colour one flip at a time.',
      reason:'Black → white → black. Each X swaps the two colours.'
    },
    rounds:[
      {steps:[
        'Choose <b>Reset to |0⟩</b>.',
        'Apply X twice. Read the circles from left to right.',
        'P(0) is the chance of reading 0. Record it after each gate.',
        'Reset and try X, I, X. I means identity and leaves the state alone.'
      ]}
    ],
    tryHint:'Compare the circles just before and after I.',
    explain:['X undoes its own change. The chance of reading 0 went from 100% to 0% and back to 100%. Inserting I left that pattern unchanged.'],
    maths:[
      {formula:'X² = I',spoken:'X squared equals the identity.'},
      'X² means two successive operations. Apply X, then apply X again. Together they have the same effect as I.'
    ],
    check:{
      prompt:'Start at 1. Apply X, I, X. What would you read?',
      choices:['0','1','Uncertain'], answer:1,
      reason:'The first X gives 0, I keeps it there and the last X restores 1.'
    },
    challenge:{
      title:'Find every route',
      steps:[
        'Start at white. Use exactly three gates, each X or I, to finish at black.',
        'Find every sequence. How do you know you have them all?'
      ],
      hint:'Group the sequences by the number of flips.',
      solution:[
        'The four routes are XII, IXI, IIX and XXX.',
        'An odd number of flips takes white to black. One X can occupy any of three places and three Xs give one more route. Zero or two flips return white. That accounts for every possibility.'
      ]
    }
  },
  {
    tab:'play', title:'One detector reading or a hundred experiments?',
    goal:'Compare a repeated measurement with fresh trials.',
    predict:{
      prompt:'Start with a qubit in state |0⟩ (black). Applying the Hadamard gate (H) creates an equal superposition of |0⟩ and |1⟩ called the <b>plus state</b>, written |+⟩.\n\nThe circle is half black and half white. Each outcome has a 50% chance when we measure. If we prepare and measure a fresh qubit ten times, what can we predict?',
      choices:['One reading must be 0','Either bit is possible, with exactly five zeros in ten trials','Either bit is possible, and the count can vary'], answer:2,
      hint:'If a coin is fair, does every group of ten tosses have to contain exactly five heads?',
      reason:'The bars describe chances. A batch could give six zeros and four ones.'
    },
    rounds:[
      {title:'One qubit',steps:[
        'Reset to |0⟩ and apply H.',
        'Choose <b>Measure this qubit</b>. Record the bit.',
        'Choose <b>Measure this qubit</b> again without using Undo, resetting or applying another gate. Does the reading change?'
      ]},
      {title:'Fresh qubits',steps:[
        'Choose <b>Run fresh trials</b> for 10, then 100, then 1,000 trials.',
        'Record the percentage of zeros in each batch. How close is each percentage to 50%?'
      ]}
    ],
    tryHint:'<b>Simulator tip.</b> Undo takes you back to an earlier simulated state. In a real experiment, you cannot simply undo a measurement to recover an unknown superposition.\n\nTen tosses of a fair coin might give seven heads and three tails. With more tosses, the percentage of heads usually gets closer to 50%, although it can move further away in any one batch. Do you see a similar pattern in your fresh trials? The coin models only independent trials in this setting.',
    explain:[
      '<b>One qubit — Why did the reading stay the same?</b>',
      'Before the first measurement, the qubit was in a superposition with a 50% chance of each outcome. Measuring it leaves it in the state corresponding to the result. This is called <b>wavefunction collapse</b>.',
      'For example, if you read 0, the qubit is now in |0⟩ (black). As long as the state and detector setting stay the same, every further measurement gives 0.',
      '<b>Fresh qubits — Why did the results vary?</b>',
      'Each fresh trial starts at |0⟩ and applies H again. That restores the 50% chance of each outcome. Six zeros in ten trials give an observed frequency of 60%, even though the probability of 0 is still 50%.',
      'Over many independent trials, the percentage of zeros tends towards 50%. This is the <b>law of large numbers</b>. An individual batch can still be further from 50% than the previous one.',
      '<b>Key takeaway.</b> Measuring one qubit 100 times and measuring 100 identically prepared qubits once each are different experiments.'
    ],
    maths:[
      'For a qubit prepared as in this experiment, we can write its state as',
      {formula:'|ψ⟩ = a|0⟩ + b|1⟩',spoken:'Ket psi equals a times ket zero plus b times ket one.'},
      'The symbol ψ (psi) names the state. The numbers a and b are <b>probability amplitudes</b>. Squaring their magnitudes gives the probability of each outcome.',
      'For the <b>plus state</b> |+⟩ from Step 1, both amplitudes are 1/√2.',
      {formula:'P(0) = P(1) = (1/√2)² = ½ = 50%',spoken:'The probabilities of zero and one each equal one over the square root of two, squared. That is one half, or fifty percent.'},
      'Together the two probabilities add up to 100%.',
      {summary:'Why 1/√2?',text:'Each outcome needs a probability of ½. Which positive number gives ½ when squared? It is √(½) = 1/√2, about 0.707. If both amplitudes were ½, the probabilities would add up to only ¼ + ¼ = ½.'}
    ],
    check:{
      prompt:'You just measured 0. With the same detector and no other change, what comes next?',
      choices:['0','1','Equally likely'], answer:0,
      reason:'The first measurement left the qubit in |0⟩. The same detector will read 0 again. To repeat the original 50/50 experiment, prepare the plus state again.'
    },
    challenge:{
      title:'The mystery qubit',
      intro:'A physicist uses the same method for every fresh preparation. Each qubit starts in |0⟩. Method A applies X. Method B applies H. You measure one qubit and get 1 (white).',
      steps:[
        'Can you tell which method the physicist used?',
        'Test each method in the simulator with 1, 10 and 100 fresh trials. Reset to |0⟩ before switching methods.',
        'Which observation would identify the method with certainty?',
        'If all 100 readings were 1, could you be absolutely certain?',
        'Would measuring the same qubit 100 times give you the same evidence?'
      ],
      hint:'Which outcomes are impossible?',
      solution:[
        'Both methods can produce a 1. Even one 0 rules out A in this ideal experiment. A always gives 1.',
        'A hundred ones from fresh trials strongly favour A. With B, the chance of that sequence is (½)¹⁰⁰, tiny but still possible. This is the probability of those data given B. It cannot tell us the probability of B given those data on its own.',
        'Repeating the measurement on the same qubit after the first 1 keeps giving 1 with either method. Only the first reading gives new evidence about the preparation.'
      ]
    }
  },
  {
    tab:'play', title:'Can a sign change a detector reading?',
    goal:'Compare two states with the same measurement probabilities.',
    predict:{
      prompt:'H on |0⟩ gives plus, |+⟩. Applying Z to |+⟩ changes the sign on the white part to give minus, |−⟩. Both states give a 50% chance of measuring 0 and a 50% chance of measuring 1.\n\nIn Run A, we apply H to the plus state |+⟩. In Run B, we apply H to the minus state |−⟩. If we then measure the qubit in each run, must we get the same result?',
      choices:yesNo, answer:1,
      hint:'What can you see in the circles that the bars leave out?',
      reason:'Although both states have identical measurement probabilities, the difference in sign can affect how they respond to the next gate.'
    },
    compareInterference:true,
    tryIntro:'Both states give 50/50 readings before the final H. Try each sequence to see what happens next. The table saves each result when you measure.',
    rounds:[
      {title:'Run A — The plus state |+⟩',steps:[
        'Reset to |0⟩ and apply H.',
        'Look at the circle and the probabilities of 0 and 1.',
        'Apply H again, then choose <b>Measure this qubit</b>. What result did you get?'
      ]},
      {title:'Run B — The minus state |−⟩',steps:[
        'Reset to |0⟩. Apply H, then Z.',
        'Notice the minus sign on the white half. Have the probabilities changed?',
        'Apply H, then choose <b>Measure this qubit</b>. How does the result compare with Run A?'
      ]}
    ],
    tryHint:'Choose <b>Measure this qubit</b> only after the final H. Measuring earlier would cause wavefunction collapse and change the experiment.',
    explain:[
      'The final H combines two contributions called amplitudes, like adding waves. With plus they cancel for 1, so we get 0. With minus they cancel for 0, so we get 1.',
      'This is <b>interference</b>. The sign difference between the two parts is a <b>relative phase</b>. A sign on the whole state leaves all predictions unchanged.'
    ],
    maths:[
      'Call the input amplitudes a and b. H gives new amplitudes a′ for 0 and b′ for 1.',
      {formula:'a′ = (a + b) / √2',spoken:'a prime is a plus b, divided by the square root of two.'},
      {formula:'b′ = (a − b) / √2',spoken:'b prime is a minus b, divided by the square root of two.'},
      'For plus, a and b are equal. For minus, they have opposite signs and equal magnitudes. Which output vanishes each time?'
    ],
    check:{
      prompt:'Which operation lets one reading distinguish plus from minus?',
      choices:['Measure directly','Apply H then measure','Apply X then measure'], answer:1,
      reason:'H maps plus to 0 and minus to 1. The other choices give equal chances for either input.'
    },
    challenge:{
      title:'Does a pause count as a measurement?',
      steps:[
        'Start at |0⟩, apply H, pause to inspect the circle, then apply H again.',
        'Run 100 fresh trials.',
        'Reset and insert <b>Measure this qubit</b> between the H gates.',
        'Run 100 more. Which experiment has a certain final result? Explain the difference.'
      ],
      hint:'What state reaches the last H in each case?',
      solution:[
        'Viewing the diagram leaves plus intact. The final H returns 0 with certainty.',
        'Measuring between the H gates leaves the qubit in |0⟩ or |1⟩. H on either gives 50/50 final probabilities. Each trial in the second batch takes the intermediate measurement afresh.'
      ]
    }
  },
  {
    tab:'bell', title:'What can a pair tell you?',
    goal:'Investigate agreement between two detectors.',
    predict:{
      prompt:'Alice reads q0 and Bob reads q1. We write Alice first, so 01 means Alice saw 0 and Bob saw 1. Each sees 0 half the time. Must they agree half the time?',
      choices:['Yes, always','No, we need their paired results'], answer:1,
      hint:'Could their lists contain the same number of zeros in a different order?',
      reason:'We need to know which results occurred together. Their lists could even match on every trial.'
    },
    rounds:[
      {title:'Round 1 · Z',steps:[
        'Choose <b>Both detectors → Z</b>, our usual 0/1 measurement.',
        'Prepare <b>Independent plus states</b>. Use <b>Finish preparation</b> if shown.',
        'Choose <b>Run fresh trials</b> for 100 fresh pairs.',
        'Add the counts for 00 and 11 to count agreements.',
        'Record the result before changing the controls.',
        'Repeat for <b>Φ+</b> (phi plus). Use <b>Next step</b> to see H and controlled-NOT (CNOT). CNOT flips target q1 in the contribution where control q0 is 1.',
        'Repeat for <b>Shared random bit</b>. A coin chooses 00 or 11 on each run.'
      ]},
      {title:'Round 2 · X',steps:[
        'Now choose <b>Both detectors → X</b> and repeat the three preparations.',
        'This setting applies H before each readout. Here 0 means plus and 1 means minus. The X gate still means a bit flip.',
        'Compare the counts for each preparation across the two settings.'
      ]}
    ],
    tryHint:'If you saw 48 pairs of 00 and 52 of 11, how many pairs disagreed?',
    explain:[
      'Each local circle gives one person’s chances. The pair table tells us how their readings fit together.',
      'In Z the independent pair agrees half the time on average. Both Φ+ and the shared bit always agree. Agreement in one setting alone cannot show entanglement.',
      'In X, independent plus gives only 00, Φ+ gives 00 or 11, and the shared bit gives all four outcomes equally often in theory.',
      '<b>Entanglement</b> means the joint quantum state cannot be reproduced by giving the two systems separate states, even with shared randomness. This comparison is not a Bell inequality test.'
    ],
    maths:[
      'The amplitudes belong to whole pairs. The ± symbol stands for a choice of plus or minus.',
      {formula:'|Φ±⟩ = (|00⟩ ± |11⟩) / √2',spoken:'Phi plus or minus is ket zero zero plus or minus ket one one, divided by the square root of two.'},
      {formula:'|Ψ±⟩ = (|01⟩ ± |10⟩) / √2',spoken:'Psi plus or minus is ket zero one plus or minus ket one zero, divided by the square root of two.'}
    ],
    check:{
      prompt:'Which results count as agreement?',
      choices:['00 and 11','01 and 10','Only 00'], answer:0,
      reason:'Compare the two bits within each trial. They match in both 00 and 11.'
    },
    challenge:{
      title:'Identify a mystery pair',
      intro:'An unknown Bell pair always disagrees in Z and always agrees in X. Which pair could it be?',
      steps:['Test Φ+, Φ−, Ψ+ and Ψ− with fresh pairs.','Could Alice identify it alone?'],
      hint:'Change only the sign first, then only the Greek letter.',
      solution:[
        'The mystery pair is Ψ+ (psi plus). Φ pairs agree in Z, Ψ pairs disagree. Plus pairs agree in X, minus pairs disagree.',
        'Alice cannot tell alone. Each individual record stays 50/50 in theory. The patterns are ideal predictions. Your finite counts are observations.'
      ]
    }
  },
  {
    tab:'dense', title:'Can one travelling qubit carry a two-bit message?',
    goal:'Trace the qubits and message in superdense coding.',
    predict:{
      prompt:'Alice and Bob share Φ+, with contributions 00 and 11. Alice wants to send 10. Which gate on her qubit changes the relative sign while keeping those two possible readings?',
      choices:['I','X','Z'], answer:2,
      hint:'Think back to the sign on the white half in Lesson 3.',
      reason:'Z changes the sign on 11. Both 00 and 11 keep their original chances.'
    },
    encoderGuide:true,
    rounds:[
      {steps:[
        'Choose <b>Message to send → 10</b>.',
        'Build the shared pair with H and CNOT.',
        'Under <b>Alice’s operation on q0</b>, choose Z.',
        'Apply it, then send q0. Who holds each qubit before and after sending?',
        'Follow Bob’s CNOT, H and <b>Measure both</b>.',
        'Try 01 next. Select Alice’s operation again.'
      ]}
    ],
    tryHint:'Compare the intended bits with the bits Bob actually read.',
    explain:[
      '<b>Worked example</b> · For 10, Z makes Φ−. Bob now holds both qubits. His CNOT leaves q0 in minus and q1 in 0. H turns minus into 1. The meter reads 10.',
      'Sending one qubit worked because the pair was shared beforehand.'
    ],
    maths:[
      'The encoders I, X, Z and X then Z produce Φ+, Ψ+, Φ− and Ψ− respectively, up to a common phase.',
      'In a matrix product the rightmost operator acts first. Alice’s X then Z is written ZX. Bob uses CNOT with control q0 and target q1, then H on q0.'
    ],
    check:{
      prompt:'After the pair is shared, what travels from Alice to Bob for one message?',
      choices:['One qubit','Two qubits','Two classical bits'], answer:0,
      reason:'Alice sends q0. Bob already has the other half, q1.'
    },
    challenge:{
      title:'A missing gate',
      steps:[
        'Send 11 with X then Z.',
        'After Bob’s CNOT, choose <b>Skip H</b>.',
        'Before measuring, inspect both sets of bars. Could Bob tell 11 from 01 using just those two Z readings?',
        'Try 01 with its correct encoder and the same missing gate.',
        'Restore H and compare.'
      ],
      hint:'Which gate turns a relative sign into a definite reading?',
      solution:[
        'Both skipped circuits give 01 or 11 with equal chances. The second bit stays 1 and the first is random in Z. One lucky match proves little.',
        'The sign still differs before measurement. Restoring H turns that difference into a definite first bit and gives the intended messages with certainty.'
      ]
    }
  },
  {
    tab:'tel', title:'What travels in teleportation?',
    goal:'Follow the input state and Alice’s message.',
    predict:{
      prompt:'Alice holds the input q0. She and Bob already share Φ+ on q1 and q2. Alice will measure q0 and q1. Would changing the input from 75% zeros to 25% zeros change how often she sends 00?',
      choices:yesNo, answer:1,
      hint:'Imagine sorting Alice’s messages by input. Which frequency would you compare across the two groups?',
      reason:'Each two-bit outcome has probability ¼ for either input. These are ideal probabilities. Actual counts can vary.'
    },
    rounds:[
      {title:'Before sending',steps:[
        'Set <b>P(0)</b> to 75%.',
        'Prepare the shared pair, apply CNOT from q0 to q1, then H on q0.',
        'Choose <b>Sample Alice’s result</b>.',
        'Before sending, compare Bob’s local bars with the preparation record. The record is a drawing.'
      ]},
      {title:'Work through 01',steps:[
        'Use <b>Another result → Inspect a possible result → 01</b>. Inspection is a simulator aid. Alice cannot select her outcome.',
        'Send both bits. Bob now has a 25% chance of 0.',
        'Choose X, apply it and compare with the original 75%.',
        'Try a different input. What changes?'
      ]}
    ],
    tryHint:'Read q0 first, then q1. Which contributions exchanged places?',
    explain:[
      'Alice sends two ordinary bits. They tell Bob which change to undo. Before they arrive his local readings reveal nothing about the input.',
      'Alice’s measurement removes the original state from q0. Only the drawing remains as a reference. No second copy survives.',
      '<b>No-cloning</b> means it is impossible to copy an arbitrary unknown state perfectly.'
    ],
    correctionGuide:true,
    maths:[
      'Call the input amplitudes a and b. In branch 01 Bob has b and a in that order.',
      {formula:'b|0⟩ + a|1⟩ → a|0⟩ + b|1⟩',spoken:'X swaps the two amplitudes, restoring a on zero and b on one.'},
      'In branch 10 Bob has a and −b. Z reverses that sign change.'
    ],
    check:{
      prompt:'In the 01 example the two amplitudes exchanged places. Which gate swaps them back for any input?',
      choices:corrections, answer:corrections.findIndex(g=>generalCorrection(1,g)),
      reason:'X swaps the two contributions. Z changes a sign.'
    },
    challenge:{
      title:'Catch a missing sign',
      steps:[
        'Reset. Choose <b>Plus</b>, prepare the pair and follow Alice’s gates.',
        'Inspect 10, send both bits and apply I instead of Z.',
        'The usual probabilities match. Which detector could reveal the error?',
        'Predict both readings, test them and repeat with Z as the correction.'
      ],
      hint:'Recall how you distinguished plus from minus.',
      solution:[
        'With I as the correction, the output is minus. Both states give 50/50 in Z.',
        'In X the reference gives 0 and the uncorrected output gives 1. After Z both give 0 in X.',
        'This test distinguishes these known alternatives. One reading cannot certify an arbitrary unknown state.'
      ]
    }
  }
];
