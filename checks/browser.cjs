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
      await act('[data-g=X]');
      await act('.opt');
      await act('#toZero');
      await page.waitForTimeout(1050);
      assert.equal(await page.innerText('.ket'),'|0⟩');
      await act('[data-g=X]');
      await act('.opt');
      await act('#apply');
      assert.equal(await page.innerText('.ket'),'|1⟩');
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
        ['bell','#nextStep',2,'#ckBell'],['dense','#dNext',6,'#ckDense'],['tel','#telNext',4,'#ckTel']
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
