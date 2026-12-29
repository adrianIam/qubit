const assert = require('node:assert/strict');
const {chromium} = require('playwright');

(async () => {
  const browser = await chromium.launch({executablePath:process.env.CHROMIUM});
  try {
    for (const keyboard of [false,true]) {
      const page = await browser.newPage({viewport: keyboard ? {width:320,height:640} : {width:1280,height:900},
        reducedMotion: keyboard?'reduce':'no-preference', colorScheme: keyboard?'dark':'light'});
      page.setDefaultTimeout(4000);
      const errors=[];
      page.on('pageerror',error=>errors.push(error.message));
      page.on('console',message=>{if(message.type()==='error') errors.push(message.text());});
      await page.route(/^https:/,route=>route.abort());
      await page.goto(process.env.URL || 'http://127.0.0.1:8010/');
      const find = selector => page.locator(selector).first();
      const act = async selector => keyboard ? find(selector).press('Space') : find(selector).click();
      const nav = id => act('[data-id='+id+']');
      const content = () => page.innerText('main');
      const narrow=async()=>assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),await content());
      const gate=async g=>{
        await act('[data-g='+g+']');
        await act('.opt');
        await act('#apply');
      };
      const snapshot=async label=>{
        if(process.env.SHOTS) await page.screenshot({path:process.env.SHOTS+'/'+label+keyboard+'.png',fullPage:true});
      };
      await narrow();
      await snapshot('home');
      await page.keyboard.press('Tab');
      assert.ok(await page.isVisible('#home:focus'));
      await page.keyboard.press('Tab');
      await page.keyboard.press('Shift+Tab');
      assert.ok(await page.isVisible('#home:focus'));
      await act('#explore');
      await act('[data-g=H]');
      await act('[data-g=H]');
      assert.equal(await page.innerText('.ket'),'|0⟩');
      await act('#home');
      await act('[data-lesson="0"]');
      await act('.qopt');
      await act('#next');
      await snapshot('play');
      await narrow();
      await act('[data-g=X]');
      await act('.opt');
      await act('#toZero');
      await page.waitForTimeout(1050);
      assert.equal(await page.innerText('.ket'),'|0⟩');
      await act('[data-g=X]');
      await act('.opt');
      await act('#apply');
      assert.equal(await page.innerText('.ket'),'|1⟩');
      await gate('I');
      await gate('X');
      await act('#next');
      await act('#next');
      await act('#compare');
      await act('#next');
      await act('.qopt');
      await act('#retry');
      await act('.qopt:nth-of-type(2)');
      await act('#next');
      await act('.qopt');
      await act('#next');
      await gate('H');
      await page.evaluate(()=>Math.random=()=>.8);
      await act('#measure');
      await page.evaluate(()=>Math.random=()=>.1);
      await act('#measure');
      assert.equal(await page.innerText('.ket'),'|1⟩');
      await act('#undo');
      await act('#undo');
      await act('#redo');
      assert.equal(await page.innerText('.ket'),'|1⟩');
      for(const n of [1,10,100,1000]){
        await page.selectOption('#size',String(n));
        await act('#run');
        assert.equal(await page.innerText('tbody tr:first-child td:first-of-type'),String(n));
        assert.equal(await page.innerText('.ket'),'|1⟩');
      }
      await narrow();
      await gate('H');
      assert.ok(await page.isDisabled('#redo'));
      assert.equal(await page.locator('.chart').count(),0);
      await act('#run');
      assert.match(await page.innerText('.chart'),/50%/);
      await page.selectOption('#lessons','2');
      await act('.qopt');
      await act('#next');
      await gate('H');
      await gate('Z');
      assert.match(await page.innerText('.ket'),/−/);
      await gate('H');
      assert.equal(await page.innerText('.ket'),'|1⟩');
      await act('#next');
      await act('summary');
      await narrow();
      await nav('quiz');
      if(keyboard){
        await find('.qzopt').focus();
        await page.keyboard.down('Enter');
        await page.keyboard.down('Enter');
        await page.keyboard.up('Enter');
        await page.keyboard.press('Tab');
      } else await find('.qzopt').dblclick();
      await nav('play');
      await nav('quiz');
      assert.match(await content(),/score so far: 1/);
      assert.equal(await page.locator('.qzopt:disabled').count(),3);
      for(const [tab,next,n,checkpoint] of [
        ['bell','#nextStep',2,'#ckBell'],['dense','#dNext',7,'#ckDense'],['tel','#telNext',3,'#ckTel']
      ]){
        await nav(tab);
        for(let i=0;i<n;i++) await act(next);
        if(tab==='tel'){
          await act('#sample');
          assert.equal(await page.locator('#correction').count(),0);
          await act('#another');
          await act('#inspect summary');
          await act('[data-out="10"]');
          await act('#send');
          await act('#correct');
          assert.match(await content(),/relative phase differs/);
          await act('#again');
          await page.selectOption('#correction','Z');
          await act('#correct');
          assert.match(await content(),/Recovered/);
          await act('[data-read=X]');
          await snapshot('tel');
        }
        if(tab==='dense'){
          assert.match(await content(),/Read 00. Different from 10/);
          await act('#dReset');
          await act(next);await act(next);
          await page.selectOption('#encoder','Z');
          for(let i=0;i<5;i++) await act(next);
          assert.match(await content(),/Read 10. Message matched/);
        }

        if(tab==='bell'){
          for(const draw of [.1,.9]){
            await page.evaluate(x=>Math.random=()=>x,draw);
            await act('#measureBtn');
            assert.match(await content(),/q0=0, q1=0/);
          }
          await act('#prepare');
          await act('#measureBtn');
          assert.match(await content(),/q0=1, q1=1/);
          await page.selectOption('#basis','X');
          await act('#run');
          await snapshot('bell');
          await act('#measureBtn');
          await act('#measureBtn');
          assert.match(await content(),/q0=1, q1=1/);
          await page.selectOption('#bsel','mix');
          assert.equal(await page.locator('.chart').count(),0);
          await act('#run');
          assert.match(await page.innerText('.chart'),/25%/);
        }
        await narrow();
        await act(checkpoint);
        await page.keyboard.press('Escape');
        await page.waitForSelector('dialog',{state:'detached'});
        assert.equal(await page.evaluate(()=>document.activeElement.id),checkpoint.slice(1));
        await act(checkpoint);
        for(let i=0;i<4;i++){
          await act('dialog .qopt');
          assert.equal(await page.locator('dialog .qopt:disabled').count(),3);
          assert.ok(await page.innerText('#qexpl'));
          await act('#qNext');
        }
        assert.match(await page.innerText('dialog'),/complete/);
        await act('#mClose');
        await page.waitForSelector('dialog',{state:'detached'});
      }
      await nav('tel');
      await act('#telReset');
      await find('#telSlider').press('Home');
      assert.match(await page.innerText('#record'),/\|1⟩/);
      await find('#telSlider').press('End');
      assert.match(await page.innerText('#record'),/\|0⟩/);
      await page.selectOption('#preset','complex');
      assert.match(await page.innerText('#record'),/i/);
      await page.selectOption('#preset','plus');
      for(let i=0;i<3;i++) await act('#telNext');
      await act('#inspect summary');
      await act('[data-out="10"]');
      await act('#send');
      await act('#correct');
      await act('[data-read=X]');
      assert.match(await content(),/Input 0, output 1/);
      await act('#another');
      await act('#inspect summary');
      await act('[data-out="01"]');
      await act('#send');
      await act('#correct');
      assert.match(await content(),/works for this input/);
      await nav('dense');
      await page.selectOption('#dsel','11');
      await act('#dNext');await act('#dNext');
      await page.selectOption('#encoder','XZ');
      for(let i=0;i<3;i++) await act('#dNext');
      await act('#skip');
      await act('#dNext');
      assert.match(await content(),/q0 was random/);
      await act('#back');await act('#back');
      await act('#dNext');await act('#dNext');
      assert.match(await content(),/Read 11. Message matched/);
      await nav('quiz');
      for(let i=0;i<12;i++){
        if(i) await act('.qzopt');
        await act('#qzNext');
      }
      assert.equal(await page.innerText('.score'),'2/12');
      assert.equal(await page.locator('#questions li button').count(),10);
      await act('#questions li button');
      assert.match(await content(),/Playground/);
      await nav('quiz');
      await act('#quizRestart');
      assert.match(await content(),/score so far: 0/);
      await act('[data-check=tel]');
      await act('#mClose');
      await page.waitForSelector('dialog',{state:'detached'});
      await act('#home');
      await act('[data-lesson="3"]');
      for(let lesson=4;lesson<=6;lesson++){
        await act('.qopt');
        await act('#next');
        await narrow();
        await act('#next');
        await act('#prev');
        await act('#next');
        await act('summary');
        await narrow();
        await act('#next');
        await act('#compare');
        await act('#next');
        await act('.qopt');
        await act('#next');
      }
      assert.ok(await page.isVisible('textarea'));
      await find('textarea').fill('Test notes');
      await act('#ticket section summary');
      await find('#ticket select').selectOption('2');
      assert.match(await content(),/Self-score 2/);
      await nav('about');
      await page.locator('details').evaluateAll(items=>items.forEach(el=>el.open=true));
      await narrow();
      await act('#theme');
      await nav('quiz');
      await act('#ticket summary');
      assert.equal(await find('textarea').inputValue(),'Test notes');
      if(!keyboard){
        // 200% page zoom with a 1280px display has a 640 CSS pixel layout.
        await page.setViewportSize({width:640,height:450});
        for(const id of ['play','bell','dense','tel','quiz','about']){
          await nav(id);
          await page.locator('details').evaluateAll(items=>items.forEach(el=>el.open=true));
          await narrow();
        }
        await page.setViewportSize({width:1280,height:900});
        await page.addStyleTag({content:'html {zoom:200%}'});
        for(const id of ['play','bell','dense','tel','quiz','about']){
          await nav(id);
          await page.locator('details').evaluateAll(items=>items.forEach(el=>el.open=true));
          await narrow();
        }
      }
      assert.deepEqual(errors,[]);
      console.log(keyboard?'Keyboard / phone passed':'Pointer / desktop passed');
    }
  } finally { await browser.close(); }
})();
