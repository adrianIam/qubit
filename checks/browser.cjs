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
        if(process.env.SHOTS) await page.screenshot({path:'../scratch/'+label+keyboard+'.png',fullPage:true});
      };
      await narrow();
      await snapshot('home');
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
        await find('.qzopt').press('Enter');
        await page.keyboard.press('Tab');
      } else await find('.qzopt').dblclick();
      await nav('play');
      await nav('quiz');
      assert.match(await content(),/score so far: 1/);
      if(!keyboard) assert.equal(await page.locator('.qzopt:disabled').count(),3);
      for(const [tab,next,n,checkpoint] of [
        ['bell','#nextStep',2,'#ckBell'],['dense','#dNext',7,'#ckDense'],['tel','#telNext',3,'#ckTel']
      ]){
        await nav(tab);
        for(let i=0;i<n;i++) await act(next);
        if(tab==='tel') await act('[data-out]');
        if(tab==='bell'){
          for(const draw of [.1,.9]){
            await page.evaluate(x=>Math.random=()=>x,draw);
            await act('#measureBtn');
            assert.match(await content(),/q0=0, q1=0/);
          }
          await act('#prepare');
          await act('#measureBtn');
          assert.match(await content(),/q0=1, q1=1/);
        }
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
      }
      assert.deepEqual(errors,[]);
      console.log(keyboard?'Keyboard / phone passed':'Pointer / desktop passed');
    }
  } finally { await browser.close(); }
})();
