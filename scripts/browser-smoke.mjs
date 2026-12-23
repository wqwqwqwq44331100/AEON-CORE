import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import {chromium} from 'playwright';

const root=process.cwd();
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.svg':'image/svg+xml','.json':'application/json; charset=utf-8','.webmanifest':'application/manifest+json; charset=utf-8','.md':'text/markdown; charset=utf-8'};
const server=http.createServer((request,response)=>{
    let pathname;
    try{
        pathname=decodeURIComponent(new URL(request.url,'http://127.0.0.1').pathname);
    }catch(error){
        response.writeHead(400).end();
        return;
    }
    let relative=pathname.replace(/^\/+/,'');
    if(!relative)relative='index.html';
    let target=path.resolve(root,relative);
    if(!target.startsWith(root+path.sep)&&target!==root){
        response.writeHead(403).end();
        return;
    }
    try{
        if(fs.existsSync(target)&&fs.statSync(target).isDirectory())target=path.join(target,'index.html');
        const data=fs.readFileSync(target);
        response.writeHead(200,{'Content-Type':mime[path.extname(target)]||'application/octet-stream','Cache-Control':'no-store'});
        response.end(data);
    }catch(error){
        response.writeHead(404,{'Content-Type':'text/plain; charset=utf-8'}).end('Not found');
    }
});
await new Promise(resolve=>server.listen(4173,'127.0.0.1',resolve));
const browser=await chromium.launch({headless:true});
const failures=[];
const newPage=async()=>{
    const page=await browser.newPage();
    await page.addInitScript(()=>{
        try{
            localStorage.setItem('aeonCoreCopyrightConsent_v1',JSON.stringify({version:'aeon-core-rights-2026-12',accepted:true,acceptedAt:new Date().toISOString()}));
            localStorage.setItem('aeonCoreMusicEnabled','false');
        }catch(error){}
    });
    page.on('pageerror',error=>failures.push('Page error: '+error.message));
    page.on('requestfailed',request=>{
        if(request.url().startsWith('http://127.0.0.1:4173/'))failures.push('Request failed: '+request.url()+' '+request.failure()?.errorText);
    });
    page.on('response',response=>{
        if(response.url().startsWith('http://127.0.0.1:4173/')&&response.status()>=400)failures.push('HTTP '+response.status()+': '+response.url());
    });
    return page;
};
const launch=async page=>{
    await page.locator('#init-start').waitFor({state:'visible',timeout:10000});
    await page.locator('#init-start').click();
    await page.locator('#core-render .text-box').waitFor({state:'attached',timeout:15000});
};
const openToolbox=async page=>{
    await page.locator('#aeon-toolbox-open').click();
    await page.locator('#aeon-toolbox-dialog').waitFor({state:'visible'});
};
const clickTab=async(page,name)=>{
    await page.locator('[data-tool-tab="'+name+'"]').click();
    await page.locator('[data-tool-panel="'+name+'"]').waitFor({state:'visible'});
};
try{
    const page=await newPage();
    await page.goto('http://127.0.0.1:4173/ru/',{waitUntil:'networkidle'});
    await launch(page);
    await openToolbox(page);
    await clickTab(page,'editor');
    await page.locator('#aeon-toolbox-editor').fill('persistence test');
    await page.locator('[data-tool-edit="upper"]').click();
    assert.equal(await page.evaluate(()=>localStorage.getItem('aeon_core_editor_draft_v1')),'PERSISTENCE TEST');
    await page.reload({waitUntil:'networkidle'});
    await launch(page);
    await openToolbox(page);
    await clickTab(page,'editor');
    assert.equal(await page.locator('#aeon-toolbox-editor').inputValue(),'PERSISTENCE TEST');
    await clickTab(page,'notes');
    await page.locator('#aeon-toolbox-note-title').fill('Browser smoke note');
    await page.locator('#aeon-toolbox-note-text').fill('This note must be saved automatically.');
    await page.waitForFunction(()=>JSON.parse(localStorage.getItem('aeon_core_tool_notes_v1')||'[]').some(note=>note.title==='Browser smoke note'&&note.text==='This note must be saved automatically.'),{timeout:10000});
    await page.reload({waitUntil:'networkidle'});
    await launch(page);
    await openToolbox(page);
    await clickTab(page,'notes');
    await page.locator('.aeon-toolbox-note-copy').filter({hasText:'Browser smoke note'}).waitFor({state:'visible',timeout:10000});
    await clickTab(page,'focus');
    await page.locator('[data-focus-minutes="5"]').click();
    await page.locator('#aeon-toolbox-focus-start').click();
    await page.waitForTimeout(1200);
    const focusBefore=await page.evaluate(()=>JSON.parse(localStorage.getItem('aeon_core_focus_timer_v1')||'null'));
    assert.ok(focusBefore&&focusBefore.running===true&&focusBefore.remaining<300);
    await page.reload({waitUntil:'networkidle'});
    await launch(page);
    await openToolbox(page);
    await clickTab(page,'focus');
    const focusAfter=await page.evaluate(()=>JSON.parse(localStorage.getItem('aeon_core_focus_timer_v1')||'null'));
    assert.ok(focusAfter&&focusAfter.running===true&&focusAfter.remaining<focusBefore.remaining);
    await clickTab(page,'generator');
    await page.locator('#aeon-toolbox-topic').fill('A persistent generator topic');
    await page.locator('#aeon-toolbox-format').selectOption('research');
    await page.locator('[data-tool-generate="plan"]').click();
    const generated=await page.evaluate(()=>JSON.parse(localStorage.getItem('aeon_core_generator_v1')||'null'));
    assert.ok(generated&&generated.topic==='A persistent generator topic'&&generated.format==='research'&&generated.result.includes('ПЛАН ИССЛЕДОВАНИЯ'));
    await clickTab(page,'local-backup');
    await page.waitForFunction(()=>Number(document.getElementById('aeon-backup-snapshots-count')?.textContent.split('/')[0]||0)>=1,{timeout:15000});
    await page.locator('#aeon-backup-create').click();
    await page.waitForTimeout(500);
    await page.evaluate(()=>{
        localStorage.setItem('aeon_core_clear_snapshot_probe_v1','SAVED_BEFORE_CLEAR');
        localStorage.clear();
    });
    await page.waitForFunction(async()=>{
        const database=await new Promise((resolve,reject)=>{
            const request=indexedDB.open('aeon-core-local-backups',1);
            request.onsuccess=()=>resolve(request.result);
            request.onerror=()=>reject(request.error);
        });
        const records=await new Promise((resolve,reject)=>{
            const request=database.transaction('snapshots','readonly').objectStore('snapshots').getAll();
            request.onsuccess=()=>resolve(request.result);
            request.onerror=()=>reject(request.error);
        });
        database.close();
        return records.some(record=>record.entries?.aeon_core_clear_snapshot_probe_v1==='SAVED_BEFORE_CLEAR');
    },{timeout:10000});
    const backupPayload=await page.evaluate(async()=>{
        const core={app:'AEON_CORE_LOCAL_BACKUP',version:1,createdAt:new Date().toISOString(),entries:{aeon_core_editor_draft_v1:'RESTORED_FROM_EXTERNAL_BACKUP'}};
        const bytes=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(JSON.stringify(core)));
        const checksum=Array.from(new Uint8Array(bytes),value=>value.toString(16).padStart(2,'0')).join('');
        return JSON.stringify({...core,checksum});
    });
    await page.locator('#aeon-backup-file').setInputFiles({name:'aeon-backup.json',mimeType:'application/json',buffer:Buffer.from(backupPayload)});
    await page.waitForFunction(()=>localStorage.getItem('aeon_core_editor_draft_v1')==='RESTORED_FROM_EXTERNAL_BACKUP',{timeout:10000});
    await clickTab(page,'checksum');
    await page.locator('#aeon-toolbox-hash-file').setInputFiles({name:'abc.txt',mimeType:'text/plain',buffer:Buffer.from('abc')});
    await page.locator('#aeon-toolbox-hash-expected').fill('ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad');
    await page.locator('#aeon-toolbox-hash-run').click();
    await page.waitForFunction(()=>document.getElementById('aeon-toolbox-hash-result')?.textContent.includes('ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad'),{timeout:10000});
    await page.close();

    const englishPage=await newPage();
    await englishPage.goto('http://127.0.0.1:4173/en/',{waitUntil:'networkidle'});
    const englishManifest=englishPage.locator('link[rel="manifest"][href="../manifest.en.webmanifest"]');
    assert.equal(await englishManifest.getAttribute('href'),'../manifest.en.webmanifest');
    assert.equal(new URL(await englishManifest.evaluate(node=>node.href)).pathname,'/manifest.en.webmanifest');
    await launch(englishPage);
    assert.equal(await englishPage.evaluate(()=>window.AEON_LANG),'en');
    assert.equal(await englishPage.locator('#aeon-language-switcher').getAttribute('aria-label'),'Site language');
    assert.equal(await englishPage.locator('#aeon-generation-context-title').textContent(),'EXTENDED GENERATION CONTEXT');
    await englishPage.locator('.site-nav-links [data-section-link="studio"]').click();
    await englishPage.locator('#studio').waitFor({state:'visible'});
    assert.equal((await englishPage.locator('#studio .studio-lead').textContent()).trim(),'Create articles, essays, learning materials, practical guides, and reports across 23 subject areas. Set the audience, purpose, format, and context; text and procedural visuals are generated locally in your browser.');
    await englishPage.locator('#aeon-generation-context > summary').click();
    assert.equal(await englishPage.locator('#aeon-generation-context').evaluate(node=>node.open),true);
    assert.equal((await englishPage.locator('#studio .studio-title').textContent()).trim(),'Universal Knowledge Studio');
    assert.equal((await englishPage.locator('label[for="studio-topic"]').textContent()).trim(),'TOPIC, QUESTION OR TASK');
    assert.equal((await englishPage.locator('#studio-generate').textContent()).trim(),'CREATE CONTENT AND VISUAL');
    assert.equal((await englishPage.locator('#aeon-quick-prompts summary').textContent()).trim(),'QUICK TOPIC STARTERS');
    assert.equal((await englishPage.locator('#aeon-shortcuts-open').textContent()).trim(),'Shortcuts');
    assert.equal(await englishPage.locator('.aeon-v3-mark').count(),0);
    await openToolbox(englishPage);
    await clickTab(englishPage,'local-backup');
    assert.equal(await englishPage.locator('#aeon-local-backup-tab').textContent(),'BACKUPS');
    await englishPage.locator('#aeon-toolbox-dialog').evaluate(dialog=>dialog.close());
    await englishPage.locator('#aeon-generation-context-select').selectOption('ethics');
    await englishPage.locator('#aeon-generation-audience').selectOption('research');
    await englishPage.locator('#aeon-generation-genre').selectOption('research');
    await englishPage.locator('#aeon-generation-depth-range').evaluate(element=>{element.value='5';element.dispatchEvent(new Event('input',{bubbles:true}));});
    await englishPage.locator('#aeon-generation-action').check();
    const contextPreferences=await englishPage.evaluate(()=>JSON.parse(localStorage.getItem('aeon_core_generation_options_v1')||'null'));
    assert.ok(contextPreferences&&contextPreferences.context==='ethics'&&contextPreferences.audience==='research'&&contextPreferences.genre==='research'&&contextPreferences.depth===5&&contextPreferences.action===true);
    await englishPage.reload({waitUntil:'networkidle'});
    await launch(englishPage);
    assert.equal(await englishPage.locator('#aeon-generation-context-select').inputValue(),'ethics');
    assert.equal(await englishPage.locator('#aeon-generation-audience').inputValue(),'research');
    assert.equal(await englishPage.locator('#aeon-generation-depth-range').inputValue(),'5');
    assert.equal(await englishPage.locator('#aeon-generation-action').isChecked(),true);
    await englishPage.locator('#studio-topic').fill('Ethics of automated decision systems');
    await englishPage.locator('#studio-generate').click();
    await englishPage.waitForFunction(()=>{
        const value=document.getElementById('studio-output')?.value||'';
        return value.includes('CONTEXT AND SCOPE')&&value.includes('ILLUSTRATIVE EXAMPLE')&&value.includes('PRACTICAL ACTION PLAN');
    },{timeout:15000});
    assert.ok((await englishPage.locator('#studio-output-status').textContent()).trim().startsWith('READY • ')&&(await englishPage.locator('#studio-output-status').textContent()).trim().endsWith(' CHARACTERS'));
    assert.ok((await englishPage.locator('.domain-pill').textContent()).trim().length>0);
    assert.ok((await englishPage.locator('.quote-author').textContent()).includes('School:'));
    const generatedEnglish=await englishPage.locator('#studio-output').inputValue();
    assert.ok(!/[А-Яа-яЁё]/.test(generatedEnglish));
    assert.ok((await englishPage.locator('#philosophy-context').innerText()).includes('CONCEPTUAL CONTEXT'));
    assert.ok(await englishPage.locator('#music-next-track').count());
    assert.equal(await englishPage.locator('#music-next-track').getAttribute('title'),'Create next composition');
    await englishPage.locator('#music-volume').evaluate(element=>{
        element.value='37';
        element.dispatchEvent(new Event('input',{bubbles:true}));
    });
    assert.equal(await englishPage.evaluate(()=>localStorage.getItem('aeonCoreMusicVolume')),'37');
    await englishPage.locator('#audio-toggle').click();
    await englishPage.waitForFunction(()=>typeof actx!=='undefined'&&actx&&actx.state==='running',{timeout:10000});
    await englishPage.locator('#audio-toggle').click();
    await englishPage.waitForFunction(()=>typeof actx!=='undefined'&&actx&&actx.state==='suspended',{timeout:10000});
    const motionName=await englishPage.locator('.orb-1').evaluate(element=>getComputedStyle(element).animationName);
    assert.notEqual(motionName,'none');
    await englishPage.setViewportSize({width:390,height:844});
    const overflow=await englishPage.evaluate(()=>document.documentElement.scrollWidth>window.innerWidth+1);
    assert.equal(overflow,false,'English interface should not overflow a narrow mobile viewport.');
    const reduceMotion=await englishPage.evaluate(()=>matchMedia('(prefers-reduced-motion: reduce)').matches);
    assert.equal(typeof reduceMotion,'boolean');
    await englishPage.close();
    if(failures.length)throw new Error(failures.join('\n'));
    process.stdout.write('Browser smoke checks passed: editor autosave and reload, note autosave and reload, focus timer restore, generator persistence, IndexedDB restore points, validated external backup import, SHA-256 verification, and English PWA configuration.\n');
}finally{
    await browser.close();
    await new Promise(resolve=>server.close(resolve));
}