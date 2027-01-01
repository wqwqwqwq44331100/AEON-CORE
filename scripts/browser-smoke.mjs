import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import {chromium} from 'playwright';
import axe from 'axe-core';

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
        const notFound=path.join(root,'404.html');
        if(fs.existsSync(notFound)){
            response.writeHead(404,{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'});
            response.end(fs.readFileSync(notFound));
            return;
        }
        response.writeHead(404,{'Content-Type':'text/plain; charset=utf-8'}).end('Not found');
    }
});
await new Promise(resolve=>server.listen(4173,'127.0.0.1',resolve));
const browser=await chromium.launch({headless:true});
const failures=[];
const stylesheetFiles=["01-foundation.css","02-core-visuals.css","03-archive-dialogs.css","04-audio-workbench.css","05-studio-security.css","06-navigation-workspace.css","07-controls-reading.css","08-launch-visual-effects.css","09-generated-content.css","10-toolbox-local-features.css","11-ambient-engine.css","12-research-storyboard.css"];
const untranslatedEnglish=async page=>page.evaluate(()=>{
    const pattern=/[А-Яа-яЁёІіЇїЄєҐґ]/;
    const excluded='script,style,textarea,input,code,pre,svg,[contenteditable="true"]';
    const findings=[];
    const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
    let node;
    while((node=walker.nextNode())){
        const parent=node.parentElement;
        const value=node.nodeValue.trim();
        if(!parent||!value||parent.closest(excluded))continue;
        if(pattern.test(value))findings.push({tag:parent.tagName,text:value.slice(0,120)});
    }
    const attributes=['placeholder','title','aria-label','aria-description','aria-valuetext','alt','data-topic'];
    for(const element of document.querySelectorAll('*'))for(const name of attributes){
        const value=element.getAttribute(name);
        if(value&&pattern.test(value))findings.push({tag:element.tagName,attribute:name,text:value.slice(0,120)});
    }
    return findings.slice(0,80);
});
const untranslatedRussian=async page=>page.evaluate(()=>{
    const pattern=/[іїєґІЇЄҐ]/;
    const excluded='script,style,textarea,input,code,pre,svg,[contenteditable="true"]';
    const findings=[];
    const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
    let node;
    while((node=walker.nextNode())){
        const parent=node.parentElement;
        const value=node.nodeValue.trim();
        if(!parent||!value||parent.closest(excluded))continue;
        if(pattern.test(value))findings.push({tag:parent.tagName,text:value.slice(0,120)});
    }
    const attributes=['placeholder','title','aria-label','aria-description','aria-valuetext','alt','data-topic'];
    for(const element of document.querySelectorAll('*'))for(const name of attributes){
        const value=element.getAttribute(name);
        if(value&&pattern.test(value))findings.push({tag:element.tagName,attribute:name,text:value.slice(0,120)});
    }
    return findings.slice(0,80);
});
const untranslatedUkrainian=async page=>page.evaluate(()=>{
    const pattern=/[ыэъёЫЭЪЁ]/;
    const russianOnly=['ВЫБРАТЬ','ВЫБЕРИТЕ','СОЗДАТЬ','СОЗДАЙТЕ','СОХРАНИТЬ','СОХРАНЕНО','СОЗДАНО','УДАЛИТЬ','УДАЛЕНО','НАСТРОЙКИ','ОБЛАСТЬ','УПРАВЛЕНИЕ','СОДЕРЖАНИЕ','ПРЕДУПРЕЖДЕНИЕ','ОШИБКА','ЗАГРУЗИТЬ','ЗАГРУЗКА','ИЗМЕНЕНИЯ','СЛЕДУЮЩИЙ','ПРЕДЫДУЩИЙ','ПОИСК','ПРОВЕРИТЬ','ОЧИСТИТЬ','ОТКРЫТЬ','ЗАКРЫТЬ','РЕЗУЛЬТАТЫ','ПРИМЕР','СИМВОЛОВ','СЛОВ','ВРЕМЯ','СЕЙЧАС','ВЫПОЛНЕНО','ЗАПУСТИТЬ','ВВЕДИТЕ','ДОБАВИТЬ'];
    const hasRussianOnlyTerms=value=>{
        const normalized=' '+value.toLocaleUpperCase('ru').replace(/[^\p{L}\p{N}]+/gu,' ')+' ';
        return russianOnly.some(term=>normalized.includes(' '+term+' '));
    };
    const excluded='script,style,textarea,input,code,pre,svg,[contenteditable="true"]';
    const findings=[];
    const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
    let node;
    while((node=walker.nextNode())){
        const parent=node.parentElement;
        const value=node.nodeValue.trim();
        if(!parent||!value||parent.closest(excluded))continue;
        if(pattern.test(value)||hasRussianOnlyTerms(value))findings.push({tag:parent.tagName,text:value.slice(0,120)});
    }
    const attributes=['placeholder','title','aria-label','aria-description','aria-valuetext','alt','data-topic'];
    for(const element of document.querySelectorAll('*'))for(const name of attributes){
        const value=element.getAttribute(name);
        if(value&&(pattern.test(value)||hasRussianOnlyTerms(value)))findings.push({tag:element.tagName,attribute:name,text:value.slice(0,120)});
    }
    return findings.slice(0,80);
});
const assertStylesheets=async page=>{
    const loaded=await page.evaluate(()=>Array.from(document.styleSheets).map(sheet=>sheet.href).filter(Boolean).map(href=>new URL(href).pathname).filter(path=>path.startsWith('/assets/css/')));
    assert.deepEqual(loaded,stylesheetFiles.map(file=>'/assets/css/'+file));
};
const runAccessibilityAudit=async(page,route,checkLightWorkspace=true)=>{
    await page.addScriptTag({content:axe.source});
    const audit=async()=>{
        const violations=await page.evaluate(async()=>{
            const report=await axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']}});
            return report.violations.map(item=>({id:item.id,impact:item.impact,description:item.help,nodes:item.nodes.map(node=>({target:node.target,summary:node.failureSummary}))}));
        });
        const blockers=violations.filter(item=>['critical','serious'].includes(item.impact));
        assert.deepEqual(blockers,[],route+' has serious or critical accessibility violations: '+JSON.stringify(blockers));
        if(violations.length)process.stdout.write('Accessibility observations for '+route+': '+JSON.stringify(violations)+'\\n');
    };
    await audit();
    if(!checkLightWorkspace)return;
    const lightTheme=await page.addStyleTag({content:'*,*::before,*::after{transition:none!important;animation:none!important}:root{--tx:#17191e!important;--ac:#006b72!important}body{background:#f6f9f6!important;background-image:none!important;color:#17191e!important}.workspace-intro{background:#f6f9f6!important;background-image:none!important}.workspace-intro *{color:#17191e!important;opacity:1!important}.workspace-meta{background:#f6f9f6!important;border-color:#555!important}'});
    await audit();
    await lightTheme.evaluate(element=>element.remove());
};
const newPage=async()=>{
    const page=await browser.newPage();
    await page.addInitScript(()=>{
        try{
            localStorage.setItem('aeonCoreCopyrightConsent_v1',JSON.stringify({version:'aeon-core-rights-2027-01',accepted:true,acceptedAt:new Date().toISOString()}));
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
    await page.waitForFunction(()=>Boolean(document.querySelector('#core-render .text-box'))&&!document.documentElement.classList.contains('aeon-language-pending'),null,{timeout:15000});
    await page.locator('#init-start').waitFor({state:'visible',timeout:10000});
    await page.locator('#init-start').click();
    await page.locator('#core-render .text-box').waitFor({state:'attached',timeout:15000});
};
const openToolbox=async page=>{
    const dialog=page.locator('#aeon-toolbox-dialog');
    if(!await dialog.isVisible())await page.locator('#aeon-toolbox-open').click();
    await dialog.waitFor({state:'visible'});
    assert.equal(await dialog.evaluate(element=>getComputedStyle(element).transform),'none','Toolbox entrance must not transform the pointer target geometry.');
    const layout=await dialog.evaluate(element=>{
        const header=element.querySelector('.aeon-toolbox-head');
        const head=header.getBoundingClientRect();
        const tabs=element.querySelector('.aeon-toolbox-tabs');
        const box=tabs.getBoundingClientRect();
        const style=getComputedStyle(tabs);
        return {display:getComputedStyle(element).display,flexWrap:style.flexWrap,overflowX:style.overflowX,zIndex:style.zIndex,headPointerEvents:getComputedStyle(header).pointerEvents,closePointerEvents:getComputedStyle(header.querySelector('.aeon-toolbox-close')).pointerEvents,headBottom:head.bottom,tabsTop:box.top};
    });
    assert.equal(layout.display,'grid','Toolbox must use separate grid rows.');
    assert.equal(layout.flexWrap,'nowrap','Toolbox tabs must remain in one row.');
    assert.ok(['auto','scroll'].includes(layout.overflowX),'Toolbox tabs must be horizontally scrollable.');
    assert.ok(Number(layout.zIndex)>=20,'Toolbox tabs must stay above the decorative header layer.');
    assert.equal(layout.headPointerEvents,'none','Decorative header must not intercept tab clicks.');
    assert.equal(layout.closePointerEvents,'auto','The toolbox close button must remain clickable.');
    assert.ok(layout.tabsTop>=layout.headBottom-1,'Toolbox tab row must not overlap its header.');
};
const clickTab=async(page,name)=>{
    await page.locator('[data-tool-tab="'+name+'"]').click();
    await page.locator('[data-tool-panel="'+name+'"]').waitFor({state:'visible'});
};
try{
    const page=await newPage();
    await page.goto('http://127.0.0.1:4173/ru/',{waitUntil:'networkidle'});
    await assertStylesheets(page);
    await launch(page);
    await runAccessibilityAudit(page,'Russian route');
    assert.deepEqual(await untranslatedRussian(page),[],'Russian route contains untranslated Ukrainian text: '+JSON.stringify(await untranslatedRussian(page)));
    await page.locator('#zen-toggle').click();
    await page.waitForFunction(()=>document.body.classList.contains('zen-mode'));
    assert.equal(await page.locator('#zen-toggle').getAttribute('aria-pressed'),'true');
    assert.equal(await page.locator('#aeon-zen-reader-title').textContent(),'ПРОСТРАНСТВО ДЗЕН-ЧТЕНИЯ');
    await page.waitForFunction(()=>document.activeElement?.id==='zen-exit');
    await page.keyboard.press('Shift+Tab');
    assert.equal(await page.evaluate(()=>document.activeElement?.id),'aeon-zen-reader-content');
    await page.keyboard.press('Tab');
    assert.equal(await page.evaluate(()=>document.activeElement?.id),'zen-exit');
    assert.ok((await page.locator('#aeon-zen-reader-content').textContent()).trim().length>80);
    await page.keyboard.press('Escape');
    await page.waitForFunction(()=>!document.body.classList.contains('zen-mode'));
    assert.equal(await page.locator('#zen-toggle').getAttribute('aria-pressed'),'false');
    assert.equal(await page.evaluate(()=>document.activeElement?.id),'zen-toggle');
    await page.locator('#aeon-motion-deck').waitFor({state:'visible'});
    assert.equal(await page.locator('#aeon-motion-title').textContent(),'ДВИЖОК ВИЗУАЛЬНОГО ДВИЖЕНИЯ');
    assert.equal(await page.locator('#aeon-motion-canvas').count(),1);
    await page.locator('#aeon-motion-scene').selectOption('orbit');
    await page.locator('#aeon-motion-intensity').evaluate(element=>{element.value='73';element.dispatchEvent(new Event('input',{bubbles:true}));});
    await page.locator('#aeon-motion-speed').evaluate(element=>{element.value='145';element.dispatchEvent(new Event('input',{bubbles:true}));});
    await page.locator('#aeon-motion-particles').evaluate(element=>{element.value='88';element.dispatchEvent(new Event('input',{bubbles:true}));});
    await page.locator('#aeon-motion-pointer').uncheck();
    const motionBeforeReload=await page.evaluate(()=>JSON.parse(localStorage.getItem('aeon_core_motion_engine_v1')||'null'));
    assert.ok(motionBeforeReload&&motionBeforeReload.scene==='orbit'&&motionBeforeReload.intensity===73&&motionBeforeReload.speed===145&&motionBeforeReload.particles===88&&motionBeforeReload.pointer===false);
    await page.locator('#aeon-motion-pause').click();
    assert.equal(await page.locator('#aeon-motion-pause').getAttribute('aria-pressed'),'true');
    await page.locator('#aeon-motion-pause').click();
    assert.equal(await page.locator('#aeon-motion-pause').getAttribute('aria-pressed'),'false');
    await page.locator('#aeon-motion-collapse').click();
    assert.equal(await page.locator('#aeon-motion-controls').isVisible(),false);
    await page.locator('#aeon-motion-collapse').click();
    await page.reload({waitUntil:'networkidle'});
    await launch(page);
    assert.equal(await page.locator('#aeon-motion-scene').inputValue(),'orbit');
    assert.equal(await page.locator('#aeon-motion-speed').inputValue(),'145');
    assert.equal(await page.locator('#aeon-motion-particles').inputValue(),'88');
    assert.equal(await page.locator('#aeon-motion-pointer').isChecked(),false);
    await page.locator('#aeon-motion-reset').click();
    assert.equal(JSON.parse(await page.evaluate(()=>localStorage.getItem('aeon_core_motion_engine_v1'))).scene,'aurora');
    const motionScenes=await page.locator('#aeon-motion-scene option').evaluateAll(options=>options.map(option=>option.value));
    assert.deepEqual(motionScenes,['aurora','orbit','tide','pulse','nebula','spiral','constellation','ribbons']);
    await page.locator('#aeon-motion-scene').selectOption('spiral');
    assert.equal(JSON.parse(await page.evaluate(()=>localStorage.getItem('aeon_core_motion_engine_v1'))).scene,'spiral');
    await page.locator('#aeon-motion-scene').selectOption('aurora');
    assert.equal(await page.locator('#aeon-toolbox-open').textContent(),'ИНСТРУМЕНТЫ');
    await openToolbox(page);
    await clickTab(page,'research');
    assert.equal(await page.locator('#aeon-research-tab').textContent(),'ИССЛЕДОВАНИЯ');
    await page.locator('#aeon-research-topic').fill('Влияние цифровой среды на концентрацию внимания');
    await page.locator('#aeon-research-goal').fill('Сравнить условия и определить проверяемые показатели.');
    await page.locator('#aeon-research-generate').click();
    const russianResearch=await page.locator('#aeon-research-output').inputValue();
    assert.ok(russianResearch.includes('ПАСПОРТ ИССЛЕДОВАНИЯ'),'Russian research brief title is missing.');
    assert.ok(russianResearch.includes('05 · Методология'),'Russian methodology section is missing.');
    assert.ok(russianResearch.length>1200,'Russian research brief is unexpectedly short.');
    await clickTab(page,'storyboard');
    assert.equal(await page.locator('#aeon-storyboard-tab').textContent(),'РАСКАДРОВКА');
    await page.locator('#aeon-storyboard-topic').fill('Путь научной идеи от вопроса к проверке');
    await page.locator('#aeon-storyboard-count').selectOption('8');
    await page.locator('#aeon-storyboard-generate').click();
    const russianStoryboard=await page.locator('#aeon-storyboard-output').inputValue();
    assert.ok(russianStoryboard.includes('РАСКАДРОВКА AEON CORE')&&russianStoryboard.includes('СЦЕНА 08')&&russianStoryboard.includes('ПРОИЗВОДСТВЕННАЯ КАРТА'));
    await clickTab(page,'notes');
    assert.equal(await page.locator('.aeon-toolbox-empty').textContent(),'Заметок пока нет. Создайте первую заметку.');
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
    assert.equal(await page.locator('#aeon-toolbox-focus-heading').getAttribute('role'),'heading');
    assert.equal(await page.locator('#aeon-toolbox-focus-display').getAttribute('aria-labelledby'),'aeon-toolbox-focus-heading');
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
    const backupPassword='AEON-CORE-Backup-2027!Secure';
    const backupPayload=await page.evaluate(async password=>{
        const core={app:'AEON_CORE_LOCAL_BACKUP',version:1,createdAt:new Date().toISOString(),entries:{aeon_core_editor_draft_v1:'RESTORED_FROM_EXTERNAL_BACKUP'}};
        const bytes=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(JSON.stringify(core)));
        const checksum=Array.from(new Uint8Array(bytes),value=>value.toString(16).padStart(2,'0')).join('');
        const payload={...core,checksum};
        const iterations=220000;
        const aad='AEON_CORE_PORTABLE_BACKUP_V1|AES-256-GCM|PBKDF2-HMAC-SHA512|220000';
        const salt=crypto.getRandomValues(new Uint8Array(16));
        const iv=crypto.getRandomValues(new Uint8Array(12));
        const material=await crypto.subtle.importKey('raw',new TextEncoder().encode(password.normalize('NFC')),'PBKDF2',false,['deriveKey']);
        const key=await crypto.subtle.deriveKey({name:'PBKDF2',salt,iterations,hash:'SHA-512'},material,{name:'AES-GCM',length:256},false,['encrypt']);
        const cipher=await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:new TextEncoder().encode(aad),tagLength:128},key,new TextEncoder().encode(JSON.stringify(payload)));
        const toBase64=value=>btoa(String.fromCharCode(...new Uint8Array(value)));
        return JSON.stringify({app:'AEON_CORE_ENCRYPTED_BACKUP',version:1,algo:'AES-256-GCM',kdf:'PBKDF2-HMAC-SHA512',kdfIterations:iterations,salt:toBase64(salt),iv:toBase64(iv),cipher:toBase64(cipher),createdAt:new Date().toISOString()});
    },backupPassword);
    await page.locator('#aeon-backup-password').fill(backupPassword);
    await page.locator('#aeon-backup-file').setInputFiles({name:'aeon-encrypted-backup.json',mimeType:'application/json',buffer:Buffer.from(backupPayload)});
    await page.waitForFunction(()=>localStorage.getItem('aeon_core_editor_draft_v1')==='RESTORED_FROM_EXTERNAL_BACKUP',{timeout:10000});
    assert.equal(await page.locator('#aeon-backup-password').inputValue(),'');
    await clickTab(page,'checksum');
    await page.locator('#aeon-toolbox-hash-file').setInputFiles({name:'abc.txt',mimeType:'text/plain',buffer:Buffer.from('abc')});
    await page.locator('#aeon-toolbox-hash-expected').fill('ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad');
    await page.locator('#aeon-toolbox-hash-run').click();
    await page.waitForFunction(()=>document.getElementById('aeon-toolbox-hash-result')?.textContent.includes('ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad'),{timeout:10000});
    assert.equal((await page.locator('#studio .studio-title').textContent()).trim(),'Универсальная студия знаний');
    assert.equal((await page.locator('#aeon-prompt-library-title').textContent()).trim(),'БИБЛИОТЕКА ИДЕЙ И ВОПРОСОВ');
    await clickTab(page,'customization');
    assert.equal(await page.locator('#aeon-customization-tab').textContent(),'ОФОРМЛЕНИЕ');
    await runAccessibilityAudit(page,'Russian route with toolbox customization',false);
    assert.deepEqual(await untranslatedRussian(page),[],'Russian tools contain untranslated Ukrainian text: '+JSON.stringify(await untranslatedRussian(page)));
    assert.equal(await page.locator('#aeon-motion-title').textContent(),'ДВИЖОК ВИЗУАЛЬНОГО ДВИЖЕНИЯ');
    await page.locator('#aeon-language-switcher').selectOption('en');
    await page.waitForURL('**/en/');
    await launch(page);
    assert.equal(await page.evaluate(()=>window.AEON_LANG),'en');
    assert.ok((await page.locator('#studio .studio-lead').textContent()).includes('Create explanations'),'English Studio introduction must be rendered natively.');
    await openToolbox(page);
    const toolboxTabLayout=await page.locator('.aeon-toolbox-tabs').evaluate(element=>({flexWrap:getComputedStyle(element).flexWrap,overflowX:getComputedStyle(element).overflowX,display:getComputedStyle(element.closest('#aeon-toolbox-dialog')).display,head:element.previousElementSibling.getBoundingClientRect().toJSON(),tabs:element.getBoundingClientRect().toJSON()}));
    assert.equal(toolboxTabLayout.flexWrap,'nowrap','Toolbox tabs must stay in one row.');
    assert.ok(['auto','scroll'].includes(toolboxTabLayout.overflowX),'Toolbox tabs must expose horizontal scrolling.');
    assert.equal(toolboxTabLayout.display,'grid','Toolbox layout must use independent grid rows.');
    assert.ok(toolboxTabLayout.tabs.top>=toolboxTabLayout.head.bottom-1,'Toolbox tabs must be positioned below the header.');
    await clickTab(page,'research');
    assert.equal(await page.locator('#aeon-research-title').textContent(),'RESEARCH LABORATORY');
    await page.locator('#aeon-research-topic').fill('Effects of visual complexity on learning');
    await page.locator('#aeon-research-method').selectOption('mixed');
    await page.locator('#aeon-research-matrix').click();
    const englishResearch=await page.locator('#aeon-research-output').inputValue();
    assert.ok(englishResearch.includes('METHOD AND MEASUREMENT MATRIX')&&!/[А-Яа-яЁёІіЇєҐґ]/.test(englishResearch));
    await clickTab(page,'storyboard');
    assert.equal(await page.locator('#aeon-storyboard-title').textContent(),'STORYBOARD STUDIO');
    await page.locator('#aeon-storyboard-topic').fill('A city adapting to extreme weather');
    await page.locator('#aeon-storyboard-count').selectOption('6');
    await page.locator('#aeon-storyboard-generate').click();
    const englishStoryboard=await page.locator('#aeon-storyboard-output').inputValue();
    assert.ok(englishStoryboard.includes('AEON CORE STORYBOARD')&&englishStoryboard.includes('SCENE 06')&&!/[А-Яа-яЁёІіЇєҐґ]/.test(englishStoryboard));
    await clickTab(page,'local-backup');
    assert.equal((await page.locator('#aeon-backup-title').textContent()).trim(),'Backup and recovery');
    assert.equal((await page.locator('#aeon-backup-local-only').textContent()).trim(),'LOCAL ONLY');
    assert.equal((await page.locator('#aeon-backup-create').textContent()).trim(),'CREATE RESTORE POINT');
    assert.deepEqual(await untranslatedEnglish(page),[],'English research and storyboard modules contain untranslated Russian text.');
    assert.equal((await page.locator('#aeon-prompt-library-title').textContent()).trim(),'IDEA AND QUESTION LIBRARY');
    await clickTab(page,'customization');
    assert.equal(await page.locator('#aeon-customization-tab').textContent(),'APPEARANCE');
    await page.close();

    const englishPage=await newPage();
    await englishPage.goto('http://127.0.0.1:4173/en/',{waitUntil:'networkidle'});
    await assertStylesheets(englishPage);
    const englishDescription=await englishPage.locator('meta[name="description"]').getAttribute('content');
    const englishOgDescription=await englishPage.locator('meta[property="og:description"]').getAttribute('content');
    assert.ok(englishDescription.startsWith('AEON CORE'));
    assert.ok(englishOgDescription&&englishOgDescription.length>40);
    assert.ok(!/[А-Яа-яЁё]/.test(englishDescription+englishOgDescription));
    assert.equal((await englishPage.title()).includes('Creative Knowledge Studio'),true);
    await englishPage.waitForFunction(()=>Boolean(document.querySelector('#core-render .text-box'))&&!document.documentElement.classList.contains('aeon-language-pending'),null,{timeout:15000});
    assert.equal(await englishPage.evaluate(()=>document.documentElement.classList.contains('aeon-language-pending')),false);
    const englishManifest=englishPage.locator('link[rel="manifest"][href="../manifest.en.webmanifest"]');
    assert.equal(await englishManifest.getAttribute('href'),'../manifest.en.webmanifest');
    assert.equal(new URL(await englishManifest.evaluate(node=>node.href)).pathname,'/manifest.en.webmanifest');
    await launch(englishPage);
    await runAccessibilityAudit(englishPage,'English route');
    assert.equal(await englishPage.locator('#aeon-motion-title').textContent(),'VISUAL MOTION ENGINE');
    assert.equal(await englishPage.locator('#aeon-motion-scene-label').textContent(),'SCENE');
    const untranslatedOnLoad=await untranslatedEnglish(englishPage);
    assert.deepEqual(untranslatedOnLoad,[],'English page contains untranslated Russian UI text: '+JSON.stringify(untranslatedOnLoad));
    assert.equal(await englishPage.evaluate(()=>window.AEON_LANG),'en');
    assert.deepEqual(await englishPage.locator('#aeon-language-switcher option').allTextContents(),['UKRAINIAN','RUSSIAN','ENGLISH']);
    assert.equal(await englishPage.locator('#aeon-language-switcher').getAttribute('aria-label'),'Site language');
    assert.equal(await englishPage.locator('#aeon-generation-context-title').textContent(),'EXTENDED GENERATION CONTEXT');
    await englishPage.locator('.site-nav-links [data-section-link="studio"]').click();
    await englishPage.locator('#studio').waitFor({state:'visible'});
    assert.ok((await englishPage.locator('#studio .studio-lead').textContent()).includes('Create explanations, learning materials, reviews, analytical texts, reports, and practical guides'),'English Studio introduction must be rendered natively.');
    await englishPage.locator('#aeon-generation-context > summary').click();
    assert.equal(await englishPage.locator('#aeon-generation-context').evaluate(node=>node.open),true);
    assert.equal((await englishPage.locator('#studio .studio-title').textContent()).trim(),'Universal Knowledge Studio');
    assert.equal(await englishPage.locator('script[src*="05-core-renderer.js"]').getAttribute('src'),'../assets/js/05-core-renderer.js?v=20270101-trilingual-studio-v8');
    assert.equal(await englishPage.evaluate(()=>typeof window.AEON_GENERATE_STUDIO),'function');
    assert.equal(await englishPage.evaluate(()=>typeof window.AEON_GENERATE_STUDIO),'function');
    assert.equal((await englishPage.locator('label[for="studio-topic"]').textContent()).trim(),'TOPIC, QUESTION, OR TASK');
    assert.equal((await englishPage.locator('#studio-generate').textContent()).trim(),'GENERATE MATERIAL AND IMAGE');
    assert.equal((await englishPage.locator('#aeon-quick-prompts summary').textContent()).trim(),'QUICK TOPIC STARTERS');
    assert.equal((await englishPage.locator('#aeon-shortcuts-open').textContent()).trim(),'Shortcuts');
    assert.equal(await englishPage.locator('.aeon-v3-mark').count(),0);
    await openToolbox(englishPage);
    const toolboxDesktopBox=await englishPage.locator('#aeon-toolbox-dialog').boundingBox();
    const toolboxDesktopViewport=await englishPage.evaluate(()=>({width:innerWidth,height:innerHeight}));
    assert.ok(Math.abs(toolboxDesktopBox.x+toolboxDesktopBox.width/2-toolboxDesktopViewport.width/2)<2,'Toolbox dialog must be centered horizontally.');
    assert.ok(Math.abs(toolboxDesktopBox.y+toolboxDesktopBox.height/2-toolboxDesktopViewport.height/2)<2,'Toolbox dialog must be centered vertically.');
    assert.equal(await englishPage.locator('#aeon-toolbox-title').textContent(),'Additional tools');
    assert.deepEqual(await untranslatedEnglish(englishPage),[],'English toolbox contains untranslated Russian interface text: '+JSON.stringify(await untranslatedEnglish(englishPage)));
    await clickTab(englishPage,'generator');
    await englishPage.locator('#aeon-toolbox-topic').fill('Ethics of human-centred automation');
    await englishPage.locator('[data-tool-generate="plan"]').click();
    const toolboxPlan=await englishPage.locator('#aeon-toolbox-result').inputValue();
    assert.ok(toolboxPlan.includes('ESSAY OUTLINE')&&!/[А-Яа-яЁёІіЇїЄєҐґ]/.test(toolboxPlan));
    await clickTab(englishPage,'editor');
    await englishPage.locator('#aeon-toolbox-editor').fill('A clear first sentence. A second sentence.\\n\\nA separate paragraph with a final thought.');
    const editorMetrics=await englishPage.locator('#aeon-toolbox-stats .aeon-toolbox-stat').allTextContents();
    assert.equal(editorMetrics.length,5);
    assert.ok(editorMetrics.some(value=>value.includes('paragraphs')));
    assert.ok(editorMetrics.some(value=>value.includes('sentences')));
    await englishPage.locator('#aeon-toolbox-editor').fill('');
    await englishPage.locator('[data-tool-copy="editor"]').first().click();
    await englishPage.waitForTimeout(100);
    assert.deepEqual(await untranslatedEnglish(englishPage),[],'English toolbox editor notification contains untranslated text: '+JSON.stringify(await untranslatedEnglish(englishPage)));
    await clickTab(englishPage,'notes');
    assert.equal(await englishPage.locator('.aeon-toolbox-empty').textContent(),'No notes yet. Create your first note.');
    await englishPage.locator('#aeon-toolbox-note-title').fill('English toolbox note');
    await englishPage.locator('#aeon-toolbox-note-text').fill('A saved note remains in the current browser profile.');
    await englishPage.waitForFunction(()=>JSON.parse(localStorage.getItem('aeon_core_tool_notes_v1')||'[]').some(note=>note.title==='English toolbox note'),{timeout:10000});
    await clickTab(englishPage,'focus');
    assert.equal(await englishPage.locator('#aeon-toolbox-focus-start').textContent(),'START');
    await englishPage.locator('#aeon-toolbox-focus-start').click();
    assert.equal(await englishPage.locator('#aeon-toolbox-focus-start').textContent(),'PAUSE');
    await englishPage.locator('#aeon-toolbox-focus-start').click();
    await clickTab(englishPage,'compare');
    assert.equal(await englishPage.locator('#aeon-toolbox-compare-run').textContent(),'COMPARE VERSIONS');
    await clickTab(englishPage,'checksum');
    assert.equal(await englishPage.locator('label[for="aeon-toolbox-hash-file"]').textContent(),'FILE TO CHECK');
    await englishPage.locator('[data-tool-tab="generator"]').focus();
    await englishPage.keyboard.press('ArrowRight');
    assert.equal(await englishPage.locator('[data-tool-tab="editor"]').getAttribute('aria-selected'),'true');
    assert.equal(await englishPage.evaluate(()=>localStorage.getItem('aeon_core_toolbox_active_tab_v1')),'editor');
    assert.deepEqual(await untranslatedEnglish(englishPage),[],'English toolbox contains untranslated dynamic UI after tool interactions: '+JSON.stringify(await untranslatedEnglish(englishPage)));
    await englishPage.setViewportSize({width:390,height:844});
    const toolboxMobileBox=await englishPage.locator('#aeon-toolbox-dialog').boundingBox();
    assert.ok(Math.abs(toolboxMobileBox.x+toolboxMobileBox.width/2-195)<2,'Toolbox dialog must remain centered on mobile.');
    assert.ok(Math.abs(toolboxMobileBox.y+toolboxMobileBox.height/2-422)<2,'Toolbox dialog must remain vertically centered on mobile.');
    await englishPage.setViewportSize({width:1280,height:900});
    await englishPage.locator('#aeon-toolbox-dialog').evaluate(dialog=>dialog.close());
    await openToolbox(englishPage);
    assert.equal(await englishPage.locator('[data-tool-tab="editor"]').getAttribute('aria-selected'),'true');
    await clickTab(englishPage,'local-backup');
    assert.equal(await englishPage.locator('#aeon-local-backup-tab').textContent(),'BACKUPS');
    assert.equal(await englishPage.locator('[data-tool-panel="local-backup"]').getAttribute('aria-labelledby'),'aeon-local-backup-tab');
    await clickTab(englishPage,'customization');
    assert.equal(await englishPage.locator('[data-tool-panel="customization"]').getAttribute('aria-labelledby'),'aeon-customization-tab');
    await englishPage.locator('#aeon-toolbox-dialog').evaluate(dialog=>dialog.close());
    await englishPage.locator('#aeon-generation-context-select').selectOption('ethics');
    await englishPage.locator('#aeon-generation-audience').selectOption('research');
    await englishPage.locator('#aeon-generation-genre').selectOption('research');
    await englishPage.locator('#aeon-generation-perspective').selectOption('critical');
    await englishPage.locator('#aeon-generation-depth-range').evaluate(element=>{element.value='5';element.dispatchEvent(new Event('input',{bubbles:true}));});
    await englishPage.locator('#aeon-generation-action').check();
    await englishPage.locator('#aeon-generation-stakeholders').check();
    await englishPage.locator('#aeon-generation-evidence').check();
    await englishPage.locator('#aeon-generation-summary').check();
    const contextPreferences=await englishPage.evaluate(()=>JSON.parse(localStorage.getItem('aeon_core_generation_options_v1')||'null'));
    assert.ok(contextPreferences&&contextPreferences.context==='ethics'&&contextPreferences.audience==='research'&&contextPreferences.genre==='research'&&contextPreferences.perspective==='critical'&&contextPreferences.depth===5&&contextPreferences.action===true&&contextPreferences.summary===true&&contextPreferences.stakeholders===true&&contextPreferences.evidence===true);
    await englishPage.reload({waitUntil:'networkidle'});
    await launch(englishPage);
    assert.equal(await englishPage.locator('#aeon-generation-context-select').inputValue(),'ethics');
    assert.equal(await englishPage.locator('#aeon-generation-audience').inputValue(),'research');
    assert.equal(await englishPage.locator('#aeon-generation-depth-range').inputValue(),'5');
    assert.equal(await englishPage.locator('#aeon-generation-perspective').inputValue(),'critical');
    assert.equal(await englishPage.locator('#aeon-generation-action').isChecked(),true);
    assert.equal(await englishPage.locator('#aeon-generation-stakeholders').isChecked(),true);
    assert.equal(await englishPage.locator('#aeon-generation-evidence').isChecked(),true);
    assert.equal(await englishPage.locator('#aeon-generation-summary').isChecked(),true);
    await englishPage.locator('#studio-topic').fill('Ethics of automated decision systems');
    await englishPage.locator('#studio-tone').selectOption('meditative');
    assert.equal(await englishPage.locator('#studio-tone').inputValue(),'meditative');
    const contextPreview=await englishPage.evaluate(()=>window.AEON_BUILD_CONTEXT('Ethics of automated decision systems','ethics',1));
    assert.ok(contextPreview.includes('CONTEXT AND SCOPE')&&contextPreview.includes('EXECUTIVE SUMMARY')&&contextPreview.includes('STAKEHOLDER PERSPECTIVES')&&contextPreview.includes('EVIDENCE VERIFICATION PLAN')&&contextPreview.includes('MINI GLOSSARY')&&contextPreview.includes('ILLUSTRATIVE EXAMPLE')&&contextPreview.includes('PRACTICAL ACTION PLAN'),'Context preview is missing a required section: '+contextPreview);
    assert.equal(await englishPage.evaluate(()=>Boolean(currentBlock)),true);
    await englishPage.locator('#studio-generate').click();
    try{
        await englishPage.waitForFunction(()=>Boolean(document.getElementById('studio-output')?.value.trim()),{timeout:10000});
    }catch(error){
        const generationState=await englishPage.evaluate(()=>({
            topic:document.getElementById('studio-topic')?.value,
            status:document.getElementById('studio-output-status')?.textContent,
            outputLength:document.getElementById('studio-output')?.value.length,
            renderer:typeof window.AEON_GENERATE_STUDIO,
            generator:typeof window.generateNew,
            category:document.getElementById('studio-category')?.value,
            currentBlock:typeof currentBlock==='undefined'?'unavailable':Boolean(currentBlock)
        }));
        throw new Error('Studio generation did not produce output: '+JSON.stringify({generationState,pageErrors:failures})+'; '+error.message);
    }
    const generatedPreview=await englishPage.locator('#studio-output').inputValue();
    for(const heading of ['CONTEXT AND SCOPE','EXECUTIVE SUMMARY','STAKEHOLDER PERSPECTIVES','EVIDENCE VERIFICATION PLAN','MINI GLOSSARY','CAUSAL PATHWAY MAP','SCENARIO SENSITIVITY CHECK','OUTPUT QUALITY RUBRIC','ILLUSTRATIVE EXAMPLE','PRACTICAL ACTION PLAN'])assert.ok(generatedPreview.includes(heading),'Missing generated section: '+heading+'; output: '+generatedPreview.slice(0,1200));
    assert.ok((await englishPage.locator('#studio-output-status').textContent()).trim().startsWith('READY • ')&&(await englishPage.locator('#studio-output-status').textContent()).trim().endsWith(' CHARACTERS'));
    assert.ok((await englishPage.locator('#core-render .domain-pill').textContent()).trim().length>0);
    assert.ok((await englishPage.locator('.quote-author').textContent()).trim().startsWith('AEON STUDIO •'));
    assert.ok(!/[А-Яа-яЁёІіЇїЄєҐґ]/.test(await englishPage.locator('.quote-author').textContent()));
    const generatedEnglish=await englishPage.locator('#studio-output').inputValue();
    assert.ok(!/[А-Яа-яЁё]/.test(generatedEnglish));
    const untranslatedAfterGeneration=await untranslatedEnglish(englishPage);
    assert.deepEqual(untranslatedAfterGeneration,[],'English interface contains untranslated text after Studio generation: '+JSON.stringify(untranslatedAfterGeneration));
    assert.ok(generatedEnglish.includes('INTERNAL ATTRIBUTION'));
    assert.ok(generatedEnglish.includes('AEON CORE • UNIVERSAL CONTENT STUDIO'));
    assert.ok((await englishPage.locator('#studio-word-count').textContent()).includes('words'));
    assert.ok((await englishPage.locator('.visual-hud span:first-child').textContent()).startsWith('ARCHETYPE:'));
    assert.ok((await englishPage.locator('.visual-caption').innerText()).includes('VISUAL INTERPRETATION'));
    assert.ok(!/[А-Яа-яЁёІіЇїЄєҐґ]/.test(await englishPage.locator('.visual-caption').innerText()));
    assert.ok((await englishPage.locator('.btn-save').textContent()).includes('SAVE')||(await englishPage.locator('.btn-save').textContent()).includes('IN VAULT'));
    assert.ok((await englishPage.locator('#philosophy-context').innerText()).includes('CONCEPTUAL CONTEXT'));
    assert.ok(!/[А-Яа-яЁёІіЇїЄєҐґ]/.test(await englishPage.locator('#philosophy-context').innerText()));
    assert.ok((await englishPage.locator('#philosophy-context').innerText()).includes('LIMITS OF INTERPRETATION'));
    await englishPage.locator('#studio-length').selectOption('treatise');
    await englishPage.locator('#studio-architecture').selectOption('research');
    await englishPage.locator('#studio-variation-level').evaluate(element=>{element.value='5';element.dispatchEvent(new Event('input',{bubbles:true}));element.dispatchEvent(new Event('change',{bubbles:true}));});
    await englishPage.locator('#studio-generate').click();
    await englishPage.waitForFunction(()=>document.getElementById('studio-output')?.value.includes('18. Limits and research agenda'),null,{timeout:15000});
    const completeTreatise=await englishPage.locator('#studio-output').inputValue();
    assert.ok(completeTreatise.includes('STYLE LENS')&&completeTreatise.includes('ANALYSIS ARCHITECTURE'));
    assert.ok(completeTreatise.includes('15. Conceptual map')&&completeTreatise.includes('18. Limits and research agenda'));
    assert.ok(completeTreatise.trim().split(/\s+/).length>350,'Complete treatise should be a substantial long-form text.');
    assert.ok(!/[А-Яа-яЁёІіЇєҐґ]/.test(completeTreatise));
    const firstTreatise=completeTreatise;
    await englishPage.locator('#studio-variation').click();
    await englishPage.waitForFunction(previous=>document.getElementById('studio-output')?.value.trim()!==previous.trim(),firstTreatise,{timeout:15000});
    const secondTreatise=await englishPage.locator('#studio-output').inputValue();
    assert.notEqual(secondTreatise,firstTreatise,'Consecutive Studio generations must not repeat the same output.');
    const recentMaterialHashes=await englishPage.evaluate(()=>JSON.parse(localStorage.getItem('aeon_core_studio_recent_materials_v2')||'[]'));
    assert.ok(recentMaterialHashes.length>=2,'Recent generation fingerprints must be saved locally.');
    await englishPage.locator('#zen-toggle').click();
    await englishPage.waitForFunction(()=>document.body.classList.contains('zen-mode'));
    assert.equal(await englishPage.locator('#zen-toggle').getAttribute('aria-pressed'),'true');
    assert.equal(await englishPage.locator('#aeon-zen-reader-title').textContent(),'ZEN READING SPACE');
    assert.ok((await englishPage.locator('#aeon-zen-reader-content').textContent()).includes('18. Limits and research agenda'));
    const zenFontBefore=Number.parseFloat(await englishPage.locator('.aeon-zen-reader-content').evaluate(element=>getComputedStyle(element).fontSize));
    await englishPage.locator('[data-zen-reader-action="larger"]').click();
    const zenFontAfter=Number.parseFloat(await englishPage.locator('.aeon-zen-reader-content').evaluate(element=>getComputedStyle(element).fontSize));
    assert.ok(zenFontAfter>zenFontBefore,'Zen reader font size control must work.');
    await englishPage.locator('[data-zen-reader-action="line"]').click();
    assert.ok(await englishPage.locator('#aeon-zen-reader').isVisible());
    await englishPage.keyboard.press('Escape');
    await englishPage.waitForFunction(()=>!document.body.classList.contains('zen-mode'));
    assert.equal(await englishPage.locator('#zen-toggle').getAttribute('aria-pressed'),'false');
    assert.equal(await englishPage.evaluate(()=>document.activeElement?.id),'zen-toggle');

    await englishPage.locator('#aeon-prompt-library > summary').click();
    await englishPage.locator('#aeon-prompt-library-search').fill('decisions they make');
    await englishPage.locator('.aeon-prompt-card').first().click();
    assert.equal(await englishPage.locator('#studio-topic').inputValue(),'How should AI systems explain the decisions they make?');
    const promptHistory=await englishPage.evaluate(()=>JSON.parse(localStorage.getItem('aeon_core_prompt_history_v1')||'[]'));
    assert.ok(promptHistory.includes('How should AI systems explain the decisions they make?'));
    await openToolbox(englishPage);
    await clickTab(englishPage,'customization');
    assert.equal(await englishPage.locator('#aeon-customization-tab').textContent(),'APPEARANCE');
    await englishPage.locator('#aeon-motion-scene').selectOption('nebula');
    await englishPage.locator('#aeon-motion-intensity').evaluate(element=>{element.value='81';element.dispatchEvent(new Event('input',{bubbles:true}));});
    await englishPage.locator('#aeon-custom-preset').selectOption('violet');
    await englishPage.locator('#aeon-custom-width').evaluate(element=>{element.value='1520';element.dispatchEvent(new Event('input',{bubbles:true}));});
    await englishPage.locator('#aeon-custom-scale').evaluate(element=>{element.value='110';element.dispatchEvent(new Event('input',{bubbles:true}));});
    await englishPage.locator('#aeon-custom-motion').selectOption('reduced');
    await englishPage.locator('#aeon-custom-grid').uncheck();
    const appearance=await englishPage.evaluate(()=>JSON.parse(localStorage.getItem('aeon_core_customization_v1')||'null'));
    assert.ok(appearance&&appearance.preset==='violet'&&appearance.accent==='#a78bfa'&&appearance.width===1520&&appearance.scale===110&&appearance.motion==='reduced'&&appearance.grid===false);
    assert.equal(await englishPage.evaluate(()=>getComputedStyle(document.documentElement).getPropertyValue('--ac').trim()),'#a78bfa');
    await englishPage.evaluate(()=>{
        localStorage.setItem('aeonCorePreferences_v1',JSON.stringify({
            version:1,
            musicEnabled:false,
            musicVolume:42,
            autoEnabled:true,
            zenEnabled:false,
            studio:{'studio-topic':'Portable topic restored','studio-tone':'academic','studio-length':'long','studio-art-style':'neural','studio-category':'technology','studio-audience':'professional','studio-purpose':'research','studio-format':'report'}
        }));
        localStorage.setItem('aeon_reader_preferences',JSON.stringify({fontSize:21,leading:1.9}));
        localStorage.setItem('aeonCoreActiveWorkspaceTab_v1','studio');
        localStorage.setItem('aeon_core_prompt_history_v1',JSON.stringify(['Portable topic restored','A second saved topic']));
    });
    const portableDownloadPromise=englishPage.waitForEvent('download');
    await englishPage.locator('#aeon-custom-export').click();
    const portableDownload=await portableDownloadPromise;
    const portablePath=path.join('/tmp',portableDownload.suggestedFilename());
    await portableDownload.saveAs(portablePath);
    const portableProfile=JSON.parse(fs.readFileSync(portablePath,'utf8'));
    assert.equal(portableProfile.app,'AEON_CORE_PORTABLE_PROFILE');
    assert.ok(portableProfile.checksum&&portableProfile.settings.appearance.preset==='violet'&&portableProfile.settings.generation);
    assert.ok(portableProfile.settings.transferable['aeonCorePreferences_v1']);
    assert.ok(portableProfile.settings.transferable['aeon_reader_preferences']);
    assert.equal(portableProfile.settings.transferable['aeonCoreActiveWorkspaceTab_v1'],'studio');
    assert.ok(portableProfile.settings.transferable['aeon_core_prompt_history_v1']);
    const portableMotion=JSON.parse(portableProfile.settings.transferable['aeon_core_motion_engine_v1']);
    assert.equal(portableMotion.scene,'nebula');
    assert.equal(portableMotion.intensity,81);
    fs.unlinkSync(portablePath);
    await englishPage.locator('#aeon-custom-preset').selectOption('amber');
    await englishPage.locator('#aeon-custom-file').setInputFiles({name:'aeon-profile.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(portableProfile))});
    await englishPage.waitForFunction(()=>JSON.parse(localStorage.getItem('aeon_core_customization_v1')||'null')?.preset==='violet',{timeout:10000});
    assert.equal(await englishPage.locator('#aeon-custom-preset').inputValue(),'violet');
    assert.equal(JSON.parse(await englishPage.evaluate(()=>localStorage.getItem('aeonCorePreferences_v1'))).musicVolume,42);
    assert.equal(JSON.parse(await englishPage.evaluate(()=>localStorage.getItem('aeon_reader_preferences'))).fontSize,21);
    assert.equal(await englishPage.evaluate(()=>localStorage.getItem('aeonCoreActiveWorkspaceTab_v1')),'studio');
    assert.ok(JSON.parse(await englishPage.evaluate(()=>localStorage.getItem('aeon_core_prompt_history_v1'))).includes('Portable topic restored'));
    const restoredMotion=JSON.parse(await englishPage.evaluate(()=>localStorage.getItem('aeon_core_motion_engine_v1')));
    assert.equal(restoredMotion.scene,'nebula');
    assert.equal(restoredMotion.intensity,81);
    assert.equal(await englishPage.locator('#studio-topic').inputValue(),'Portable topic restored');
    assert.equal(await englishPage.locator('#aeon-generation-perspective').inputValue(),'critical');
    await englishPage.reload({waitUntil:'networkidle'});
    await launch(englishPage);
    assert.equal(await englishPage.evaluate(()=>getComputedStyle(document.documentElement).getPropertyValue('--ac').trim()),'#a78bfa');
    assert.equal(await englishPage.evaluate(()=>document.body.dataset.aeonMotion),'reduced');
    assert.equal(await englishPage.locator('#aeon-generation-perspective').inputValue(),'critical');
    const untranslatedAfterUse=await untranslatedEnglish(englishPage);
    assert.deepEqual(untranslatedAfterUse,[],'English interface exposed untranslated Russian UI text after interaction: '+JSON.stringify(untranslatedAfterUse));

    assert.ok(await englishPage.locator('#music-next-track').count());
    assert.equal(await englishPage.locator('#music-next-track').getAttribute('title'),'Create the next composition');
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

    const ukrainianPage=await newPage();
    await ukrainianPage.goto('http://127.0.0.1:4173/uk/',{waitUntil:'networkidle'});
    await assertStylesheets(ukrainianPage);
    assert.equal(await ukrainianPage.evaluate(()=>document.documentElement.lang),'uk');
    assert.ok((await ukrainianPage.locator('meta[name="description"]').getAttribute('content')).includes('локальний'));
    assert.equal(await ukrainianPage.locator('link[rel="canonical"]').getAttribute('href'),'https://wqwqwqwq44331100.github.io/AEON-CORE/uk/');
    assert.equal(await ukrainianPage.locator('meta[property="og:locale"]').getAttribute('content'),'uk_UA');
    await ukrainianPage.waitForFunction(()=>Boolean(document.querySelector('#core-render .text-box'))&&!document.documentElement.classList.contains('aeon-language-pending'),null,{timeout:15000});
    await launch(ukrainianPage);
    await runAccessibilityAudit(ukrainianPage,'Ukrainian route');
    assert.equal(await ukrainianPage.evaluate(()=>window.AEON_LANG),'uk');
    assert.deepEqual(await ukrainianPage.locator('#aeon-language-switcher option').allTextContents(),['УКРАЇНСЬКА','РОСІЙСЬКА','АНГЛІЙСЬКА']);
    assert.equal(await ukrainianPage.locator('#aeon-language-switcher').getAttribute('aria-label'),'Мова сайту');
    assert.equal(await ukrainianPage.locator('#aeon-motion-title').textContent(),'РУШІЙ ВІЗУАЛЬНОГО РУХУ');
    assert.ok((await ukrainianPage.locator('#aeon-motion-description').textContent()).includes('Налаштуйте живу сцену'),'Motion engine description must be native Ukrainian.');
    assert.equal(await ukrainianPage.locator('#aeon-customization-tab').count(),1);
    assert.deepEqual(await untranslatedUkrainian(ukrainianPage),[],'Ukrainian interface contains untranslated Russian-only text: '+JSON.stringify(await untranslatedUkrainian(ukrainianPage)));
    await ukrainianPage.locator('.site-nav-links [data-section-link="studio"]').click();
    await ukrainianPage.locator('#studio').waitFor({state:'visible'});
    assert.equal((await ukrainianPage.locator('#studio .studio-title').textContent()).trim(),'Універсальна студія знань');
    assert.ok((await ukrainianPage.locator('#studio .studio-lead').textContent()).includes('Створюйте пояснення'),'Ukrainian Studio introduction must be rendered natively.');
    await ukrainianPage.locator('#studio-topic').fill('Етика систем автоматизованого ухвалення рішень');
    await ukrainianPage.locator('#studio-tone').selectOption('meditative');
    await ukrainianPage.evaluate(()=>{window.__aeonStudioEvent=null;window.addEventListener('aeon:studio-generated',event=>{window.__aeonStudioEvent=event.detail;},{once:true});});
    await ukrainianPage.locator('#studio-generate').click();
    await ukrainianPage.waitForFunction(()=>Boolean(document.getElementById('studio-output')?.value.trim()),null,{timeout:15000});
    const generatedUkrainian=await ukrainianPage.locator('#studio-output').inputValue();
    assert.ok(generatedUkrainian.includes('ВНУТРІШНЯ АТРИБУЦІЯ'));
    assert.ok(generatedUkrainian.includes('УНІВЕРСАЛЬНА ТВОРЧА СТУДІЯ'));
    assert.ok((await ukrainianPage.locator('#studio-word-count').textContent()).includes('слів'));
    assert.ok(generatedUkrainian.includes('ТЕМА')||generatedUkrainian.includes('МЕТА'),'Ukrainian content must contain localized Studio topic fields.');
    assert.equal((await ukrainianPage.evaluate(()=>window.__aeonStudioEvent))?.language,'uk','Studio generation event must retain the Ukrainian locale.');
    assert.ok((await ukrainianPage.locator('.visual-caption').innerText()).includes('ВІЗУАЛЬНА ІНТЕРПРЕТАЦІЯ'));
    assert.ok((await ukrainianPage.locator('#studio-word-count').textContent()).includes('слів'),'Ukrainian word count must use Ukrainian grammar.');
    assert.equal(await ukrainianPage.locator('#studio-source-label').textContent(),'ДОДАТКОВИЙ КОНТЕКСТ АБО МАТЕРІАЛИ');
    assert.ok((await ukrainianPage.locator('#studio-source-notes').getAttribute('placeholder')).startsWith('Додайте вихідні дані'));
    assert.ok((await ukrainianPage.locator('#studio-category option').first().textContent()).includes('Визначити'));
    assert.ok((await ukrainianPage.locator('#studio-output-status').textContent()).trim().startsWith('ГОТОВО • '));
    assert.ok(/[іїєґІЇЄҐ]/.test(generatedUkrainian),'Generated Studio output should contain Ukrainian orthography.');
    assert.ok(!/[ыэъёЫЭЪЁ]/.test(generatedUkrainian),'Generated Studio output must not contain Russian-only letters.');
    assert.ok(generatedUkrainian.includes('\n\n'),'Generated Studio output must preserve paragraph breaks.');
    for(const [tone,marker] of [['dialectical','Проблема «'],['existential','Запитання «'],['analytical','Аналіз теми «'],['poetic','Ідея «']]){
        await ukrainianPage.locator('#studio-tone').selectOption(tone);
        const previous=await ukrainianPage.locator('#studio-output').inputValue();
        await ukrainianPage.locator('#studio-generate').click();
        await ukrainianPage.waitForFunction(value=>document.getElementById('studio-output')?.value.trim()!==value,previous,{timeout:15000});
        const variant=await ukrainianPage.locator('#studio-output').inputValue();
        assert.ok(variant.includes(marker),'The '+tone+' style must use its native Ukrainian text bank.');
        assert.ok(/[іїєґІЇЄҐ]/.test(variant),'The '+tone+' style must contain Ukrainian orthography.');
        assert.ok(!/[ыэъёЫЭЪЁ]/.test(variant),'The '+tone+' style must not contain Russian-only letters.');
        assert.ok(variant.includes('\n\n'),'The '+tone+' style must preserve paragraph breaks.');
    }
    await ukrainianPage.locator('#studio-format').selectOption('report');
    const beforeReport=await ukrainianPage.locator('#studio-output').inputValue();
    await ukrainianPage.locator('#studio-generate').click();
    await ukrainianPage.waitForFunction(value=>document.getElementById('studio-output')?.value.trim()!==value,beforeReport,{timeout:15000});
    const ukrainianReport=await ukrainianPage.locator('#studio-output').inputValue();
    assert.ok(/[іїєґІЇЄҐ]/.test(ukrainianReport),'Ukrainian report output must use Ukrainian orthography.');
    assert.ok(!/[ыэъёЫЭЪЁ]/.test(ukrainianReport),'Ukrainian report output must not contain Russian-only letters.');
    assert.ok(ukrainianReport.includes('ЗВІТ')||ukrainianReport.includes('ДОКЛАД'),'Ukrainian report format must be translated.');
    assert.ok(ukrainianReport.includes('ВНУТРІШНЯ АТРИБУЦІЯ'));
    assert.ok((await ukrainianPage.locator('#studio-output-status').textContent()).trim().startsWith('ГОТОВО • '));
    await ukrainianPage.locator('#studio-format').selectOption('article');
    assert.ok((await ukrainianPage.locator('#philosophy-context').innerText()).includes('ПОНЯТТЄВА РАМКА'));
    const ukrainianContextOptions=['summary','definitions','example','counter','stakeholders','scenarios','questions','risk','metrics','glossary','evidence','roadmap','action','checklist'];
    for(const option of ukrainianContextOptions)await ukrainianPage.locator('#aeon-generation-'+option).check();
    const ukrainianContext=await ukrainianPage.evaluate(()=>window.AEON_BUILD_CONTEXT('Етика автоматизованих систем ухвалення рішень','ethics',2));
    for(const heading of ['КОНТЕКСТ І РАМКА','АУДИТОРІЯ','ФОРМАТ МАТЕРІАЛУ','СТРУКТУРА МІРКУВАННЯ','ПЕРСПЕКТИВА АНАЛІЗУ','ПОГЛИБЛЕНИЙ АНАЛІЗ','КОРОТКИЙ ПІДСУМОК','РОБОЧІ ВИЗНАЧЕННЯ','ЗАЦІКАВЛЕНІ СТОРОНИ','МОЖЛИВІ СЦЕНАРІЇ','РИЗИКИ ТА МЕЖІ','КРИТЕРІЇ ОЦІНЮВАННЯ','МІНІГЛОСАРІЙ','ПЛАН ПЕРЕВІРКИ ДЖЕРЕЛ','ЕТАПИ РЕАЛІЗАЦІЇ','ІЛЮСТРАТИВНИЙ ПРИКЛАД','КОНТРАРГУМЕНТ І ВІДПОВІДЬ','ЗАПИТАННЯ ДЛЯ ПОДАЛЬШОГО ДОСЛІДЖЕННЯ','ПРАКТИЧНИЙ ПЛАН ДІЙ','КОНТРОЛЬНИЙ СПИСОК'])assert.ok(ukrainianContext.includes(heading),'Missing Ukrainian context section: '+heading);
    assert.ok(/[іїєґІЇЄҐ]/.test(ukrainianContext));
    assert.ok(!/[ыэъёЫЭЪЁ]/.test(ukrainianContext),'Ukrainian generation context contains Russian-only letters.');
    await openToolbox(ukrainianPage);
    await clickTab(ukrainianPage,'research');
    assert.equal(await ukrainianPage.locator('#aeon-research-tab').textContent(),'ДОСЛІДЖЕННЯ');
    assert.equal(await ukrainianPage.locator('#aeon-research-title').textContent(),'ДОСЛІДНИЦЬКА ЛАБОРАТОРІЯ');
    await ukrainianPage.locator('#aeon-research-topic').fill('Вплив цифрових середовищ на навчання');
    await ukrainianPage.locator('#aeon-research-goal').fill('Визначити чинники та показники, що впливають на результат.');
    await ukrainianPage.locator('#aeon-research-method').selectOption('mixed');
    await ukrainianPage.locator('#aeon-research-generate').click();
    const ukrainianResearch=await ukrainianPage.locator('#aeon-research-output').inputValue();
    assert.ok(ukrainianResearch.includes('ПАСПОРТ ДОСЛІДЖЕННЯ'));
    assert.ok(/[іїєґІЇЄҐ]/.test(ukrainianResearch));
    await clickTab(ukrainianPage,'storyboard');
    assert.equal(await ukrainianPage.locator('#aeon-storyboard-tab').textContent(),'РОЗКАДРУВАННЯ');
    assert.equal(await ukrainianPage.locator('#aeon-storyboard-title').textContent(),'СТУДІЯ РОЗКАДРУВАННЯ');
    await ukrainianPage.locator('#aeon-storyboard-topic').fill('Міська екосистема та зміна клімату');
    await ukrainianPage.locator('#aeon-storyboard-count').selectOption('6');
    await ukrainianPage.locator('#aeon-storyboard-generate').click();
    const ukrainianStoryboard=await ukrainianPage.locator('#aeon-storyboard-output').inputValue();
    assert.ok(ukrainianStoryboard.includes('РОЗКАДРУВАННЯ AEON CORE'));
    assert.ok(ukrainianStoryboard.includes('СЦЕНА 06'));
    assert.ok(ukrainianStoryboard.includes('ВИРОБНИЧА КАРТА'));
    assert.equal((await ukrainianPage.locator('#aeon-prompt-library-title').textContent()).trim(),'БІБЛІОТЕКА ІДЕЙ І ЗАПИТАНЬ');
    await clickTab(ukrainianPage,'customization');
    assert.equal(await ukrainianPage.locator('#aeon-customization-tab').textContent(),'ОФОРМЛЕННЯ');
    assert.equal(await ukrainianPage.locator('#aeon-custom-title').textContent(),'Налаштування інтерфейсу');
    await clickTab(ukrainianPage,'local-backup');
    assert.equal((await ukrainianPage.locator('#aeon-backup-title').textContent()).trim(),'Резервне копіювання та відновлення');
    assert.equal((await ukrainianPage.locator('#aeon-backup-local-only').textContent()).trim(),'ЛИШЕ ЛОКАЛЬНО');
    assert.equal((await ukrainianPage.locator('#aeon-backup-create').textContent()).trim(),'СТВОРИТИ ТОЧКУ');
    await ukrainianPage.locator('#aeon-custom-width').evaluate(element=>{element.value='1520';element.dispatchEvent(new Event('input',{bubbles:true}));});
    assert.equal(JSON.parse(await ukrainianPage.evaluate(()=>localStorage.getItem('aeon_core_customization_v1'))).width,1520);
    assert.deepEqual(await untranslatedUkrainian(ukrainianPage),[],'Ukrainian feature panels contain untranslated Russian-only text: '+JSON.stringify(await untranslatedUkrainian(ukrainianPage)));
    await ukrainianPage.setViewportSize({width:390,height:844});
    assert.equal(await ukrainianPage.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false,'Ukrainian interface should not overflow a narrow mobile viewport.');
    await ukrainianPage.close();

    const recoveryPage=await browser.newPage();
    const recoveryResponse=await recoveryPage.goto('http://127.0.0.1:4173/missing-route-ua-check',{waitUntil:'networkidle'});
    assert.equal(recoveryResponse.status(),404);
    assert.equal(await recoveryPage.evaluate(()=>document.documentElement.lang),'uk');
    assert.ok((await recoveryPage.locator('h1').textContent()).includes('Сторінку не знайдено'));
    assert.equal(await recoveryPage.locator('a.primary').getAttribute('href'),'./uk/');
    await recoveryPage.close();

    if(failures.length)throw new Error(failures.join('\n'));
    process.stdout.write('Browser smoke checks passed: editor and note persistence, research laboratory, storyboard generation, eight visual scenes, focus timer restore, generator persistence, IndexedDB restore points, validated backup import, SHA-256 verification, and three-language PWA configuration.\n');
}finally{
    await browser.close();
    await new Promise(resolve=>server.close(resolve));
}