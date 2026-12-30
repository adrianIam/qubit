const assert = require('node:assert/strict');

// Traverse the six lessons without jumping ahead. Desktop reviews each solution,
// phone advances without opening any, then returns to the skipped investigations.
module.exports = async function guided({page,keyboard,act,gate,find,narrow,snapshot}){
  const read = selector => find(selector).innerText();
  const visible = selector => find(selector).isVisible();
  const answer = i => act(`.lesson .qopt:nth-of-type(${i+1})`);
  const next = () => act('#next');
  const expectStage = async (step,name)=>{
    assert.equal((await read('.lesson .eyebrow')).toLowerCase(),`step ${step} of 5 · ${name}`);
    const question=step===1 || step===4;
    assert.equal(await visible('.promptArt'),question);
    assert.equal(await visible('.bench'),!question);
    await narrow();
  };
  const hint = async ()=>{
    assert.ok(!await visible('.hint p'));
    await act('.hint summary');
    const text=await read('.hint p');
    assert.ok(text.length>10);
    await act('.hint summary');
    return text;
  };
  const attempt = async (correct,retry)=>{
    assert.ok(await page.isDisabled('#next'));
    assert.equal(await page.locator('.lesson .pred').count(),0);
    if(retry){
      await answer(correct?0:1);
      assert.match(await read('.lesson .pred'),/^Not quite\..{15}/);
      assert.ok(await page.isEnabled('#next'));
      await act('#retry');
      assert.ok(await visible('.qopt:focus'));
      assert.ok(await page.isDisabled('#next'));
    }
    await answer(correct);
    assert.match(await read('.lesson .pred'),/^Correct\..{15}/);
    assert.ok(await visible('#next:focus'));
    assert.equal(await read('#next'),'Continue');
  };
  const run = async n=>{
    await page.selectOption('#size',String(n));
    await act('#run');
    const counts=await page.locator('.chart tbody td:first-of-type').allInnerTexts();
    assert.equal(counts.reduce((sum,x)=>sum+Number(x),0),n);
    return counts.map(Number);
  };
  const buttons=async (...names)=>{for(const name of names) await act('#'+name);};
  const pairs=async (preparation,setting)=>{
    await page.selectOption('#basis',setting);
    await page.selectOption('#bsel',preparation);
    assert.ok(!await visible('.chart'));
    if(preparation==='Phi+') await buttons('nextStep','nextStep');
    else if(await visible('#finishPair')) await act('#finishPair');
    assert.match(await read('.bench'),new RegExp('Joint probabilities · '+setting));
    if(setting==='X'&&preparation!=='mix') assert.match(await read('.readout'),/Prepared ket · before detector H/);
    return run(100);
  };
  const dense=async (message,encoder,skip=false)=>{
    await page.selectOption('#dsel',message);
    await act('#dReset');
    assert.match(await read('.bench .eyebrow'),/circuit · 1 of 8/i);
    await buttons('dNext','dNext');
    assert.equal(await page.inputValue('#encoder'),'I');
    await page.selectOption('#encoder',encoder);
    await act('#dNext');
    assert.match(await read('.pair'),/Alice \/ q0/);
    await buttons('dNext','dNext',skip?'skip':'dNext');
    assert.match(await read('.pair'),/Bob \/ q0/);
    if(skip) assert.deepEqual(await page.locator('.pair .bars b').allInnerTexts(),['50%','50%','0%','100%']);
    await act('#dNext');
    return read('#denseStatus');
  };

  const experiments=[
    async ()=>{
      await snapshot('play');
      await act('[data-g=X]');
      await act('.opt');
      await act('#toZero');
      await page.waitForTimeout(1050);
      assert.equal(await read('.ket'),'|0⟩');
      await gate('X');
      assert.equal(await read('.ket'),'|1⟩');
      await gate('X');
      assert.equal(await read('.ket'),'|0⟩');
      await act('#toZero');
      for(const op of 'XIX') await gate(op);
      assert.equal(await read('.ket'),'|0⟩');
    },
    async ()=>{
      await act('#toZero');
      await act('[data-g=H]');
      await act('.opt');
      assert.match(await read('#predFeedback'),/splits black/);
      assert.doesNotMatch(await read('#predFeedback'),/cancel/);
      await act('#apply');
      await page.evaluate(()=>Math.random=()=>.8);
      await act('#measure');
      await page.evaluate(()=>Math.random=()=>.1);
      await act('#measure');
      assert.equal(await read('.ket'),'|1⟩');
      assert.match(await read('#trialCaption'),/apply H and measure once.*50%/);
      assert.doesNotMatch(await read('.bench'),/Z reading|intermediate meter/i);
      await buttons('undo','undo','redo');
      assert.equal(await read('.ket'),'|1⟩');
      for(const n of [10,100,1000]){
        assert.deepEqual(await run(n),[n,0]); // deterministic .1 on fresh plus
        assert.equal(await read('.ket'),'|1⟩');
      }
      await gate('H');
      assert.ok(await page.isDisabled('#redo'));
      assert.ok(!await visible('.chart'));
      await act('#undo');
      await run(100);
      await page.selectOption('#lessons','0');
      await page.selectOption('#lessons','1');
      assert.equal(await read('.ket'),'|1⟩');
      assert.ok(await visible('.chart'));
    },
    async ()=>{
      assert.ok(!await visible('#run'));
      const readings=()=>page.locator('.comparison tbody tr:last-child td').allInnerTexts();
      await act('#toZero');
      await gate('H');
      await act('#measure');
      assert.deepEqual(await readings(),['—','—']);
      for(const sign of [false,true]){
        await act('#toZero');
        await gate('H');
        if(sign) await gate('Z');
        assert.equal((await read('.ket')).includes('−'),sign);
        assert.deepEqual(await page.locator('.readout .bars b').allInnerTexts(),['50%','50%']);
        await gate('H');
        assert.deepEqual(await readings(),[sign?'0':'—','—']);
        await act('#measure');
        assert.equal(await read('.ket'),sign?'|1⟩':'|0⟩');
        assert.deepEqual(await readings(),['0',sign?'1':'—']);
        assert.equal(await page.locator('.comparison svg').count(),sign?2:1);
      }
    },
    async ()=>{
      for(const setting of ['Z','X']){
        for(const type of ['independent','Phi+','mix']) await pairs(type,setting);
      }
      await snapshot('guidedPairs');
    },
    async ()=>{
      assert.match(await read('.operations'),/X then Z/);
      assert.match(await dense('10','I'),/Read 00.*Different from 10.*unchanged.*try another encoder/);
      assert.match(await dense('10','Z'),/Read 10. Message matched/);
      assert.match(await dense('01','X'),/Read 01. Message matched/);
    },
    async ()=>{
      await act('#telReset');
      assert.equal(await page.inputValue('#telSlider'),'75');
      assert.match(await read('#record'),/labelled bars/);
      await buttons('telNext','telNext','telNext','sample');
      assert.match(await read('.readout'),/50%/);
      assert.ok(!await visible('#correction'));
      await act('#another');
      await act('#inspect summary');
      await act('[data-out="01"]');
      await act('#send');
      assert.deepEqual(await page.locator('.readout .bars b').allInnerTexts(),['25%','75%']);
      await page.selectOption('#correction','X');
      await act('#correct');
      assert.match(await read('#recovery'),/Recovered/);
      assert.equal((await page.locator('.readout .bars b').allInnerTexts())[2],'75%');
    }
  ];
  const challenges=[
    async ()=>{
      for(const route of ['XII','IXI','IIX','XXX']){
        await act('#toOne');
        for(const op of route) await gate(op);
        assert.equal(await read('.ket'),'|0⟩');
      }
    },
    async ()=>{
      await act('#toOne');
      await gate('X');
      assert.match(await read('#trialCaption'),/1⟩ \(white\).*apply X.*100%/);
      assert.deepEqual(await run(1),[1,0]);
      for(const g of ['X','H']){
        await act('#toZero');
        await gate(g);
        assert.match(await read('#trialCaption'),new RegExp('apply '+g+' and measure once'));
        for(const n of [1,10,100]) assert.deepEqual(await run(n),g==='X'?[0,n]:[n,0]);
      }
    },
    async ()=>{
      assert.ok(await visible('#run'));
      assert.ok(!await visible('.comparison'));
      for(const meter of [false,true]){
        await act('#toZero');
        await gate('H');
        if(meter) await act('#measure');
        await gate('H');
        assert.equal((await read('.circuit')).includes('M →'),meter);
        assert.equal((await read('#trialCaption')).includes('intermediate measurement afresh'),meter);
        await run(100);
        assert.equal(await read('.chart tbody tr:first-child td:last-child'),meter?'50%':'100%');
      }
    },
    async ()=>{
      for(const setting of ['Z','X']){
        for(const type of ['Phi+','Phi-','Psi+','Psi-']){
          const [a,,,d]=await pairs(type,setting);
          const agree=setting==='Z'?type.startsWith('Phi'):type.endsWith('+');
          assert.equal(a+d,agree?100:0);
        }
      }
    },
    async ()=>{
      for(const [message,encoder] of [['11','XZ'],['01','X']]){
        await dense(message,encoder,true);
        assert.match(await dense(message,encoder),/Message matched/);
      }
    },
    async ()=>{
      await act('#telReset');
      await page.selectOption('#preset','plus');
      await buttons('telNext','telNext','telNext');
      await act('#inspect summary');
      await act('[data-out="10"]');
      await buttons('send','correct');
      assert.doesNotMatch(await read('#recovery'),/X detector/);
      assert.match(await read('#recovery'),/relative phase differs/);
      await act('[data-read=Z]');
      await act('[data-read=X]');
      assert.match(await read('#trialReading'),/Input 0, output 1/);
      await act('#again');
      await page.selectOption('#correction','Z');
      await act('#correct');
      await act('[data-read=X]');
      assert.match(await read('#trialReading'),/Input 0, output 0/);
      await snapshot('guidedTel');
    }
  ];

  const solutions=[/XII, IXI, IIX and XXX/,/\(½\)¹⁰⁰/,/plus intact/,/mystery pair is Ψ\+/,/01 or 11 with equal chances/,/After Z both give 0/];
  const compare=async i=>{
    await act('#compare');
    assert.match(await read('#solution'),solutions[i]);
    assert.equal(await read('#challengeStatus'),'Reviewed');
    await narrow();
  };
  await act('#home');
  await act('[data-lesson="0"]');
  for(let i=0;i<6;i++){
    await expectStage(1,'predict');
    assert.ok(!await visible('.operations'));
    const predictHint=await hint();
    await attempt([0,2,1,1,2,1][i],!keyboard);
    if(i===4) assert.ok(await visible('.operations'));
    await next();
    await expectStage(2,'try');
    const tryHint=await hint();
    assert.notEqual(predictHint,tryHint);
    if(keyboard){
      await find('a[href="#experiment"]').press('Enter');
      assert.ok(await visible('#experiment:focus'));
    }
    await experiments[i]();
    await narrow();
    if(keyboard){
      await find('a[href="#instructions"]').press('Enter');
      assert.ok(await visible('#instructions:focus'));
    }
    await next();
    await expectStage(3,'explain');
    if(i===5) assert.match(await read('.operations'),/X then Z/);
    await act('.maths summary');
    if(i===1){
      await act('.maths details summary');
      assert.match(await read('.maths'),/0.707/);
      assert.equal(await page.locator('.formula[aria-label]').count(),2);
      assert.ok(await page.locator('.formula span').evaluateAll(terms=>terms.every(term=>
        term.offsetHeight<=Math.ceil(parseFloat(getComputedStyle(term).lineHeight)))));
      await snapshot('maths');
    }
    await narrow();
    await next();
    await expectStage(4,'check');
    await attempt([1,0,1,0,0,1][i],keyboard);
    await next();
    await expectStage(5,'challenge');
    await act('#prev');
    assert.match(await read('.lesson .pred'),/^Correct/);
    await next();
    assert.ok(!await visible('#solution'));
    assert.equal(await read('#next'),i===5?'Finish':'Next lesson');
    if(!keyboard) assert.equal(new Set([predictHint,tryHint,await hint()]).size,3);
    await challenges[i]();
    await narrow();
    if(!keyboard) await compare(i);
    await next();
    console.log('Lesson '+(i+1)+' passed');
  }
  assert.ok(await visible('#ticket[open] summary:focus'));
  await act('#home');
  assert.equal(await page.locator('.path .sr').count(),6);
  for(let i=0;i<6;i++){
    await act('.path [data-lesson="'+i+'"]');
    assert.equal(await read('#challengeStatus'),keyboard?'Skipped':'Reviewed');
    if(keyboard){
      await hint();
      await compare(i);
    }
    await act('#prev');
    assert.match(await read('.lesson .pred'),/^Correct/);
    await buttons('prev','prev','prev');
    assert.match(await read('.lesson .pred'),/^Correct/);
    await act('#home');
  }
  // A wrong Check answer can also be followed immediately by Continue.
  await act('.path [data-lesson="0"]');
  await buttons('next','next','next','retry');
  await answer(0);
  await next();
  await expectStage(5,'challenge');
  await act('.review summary');
  await act('.review button');
  await expectStage(2,'try');
};
