import fs from 'node:fs';
import path from 'node:path';

const root=process.cwd();
const errors=[];
const read=file=>fs.readFileSync(path.join(root,file),'utf8');
const exists=file=>fs.existsSync(path.join(root,file));
const jsFiles=["01-core-engine.js","02-studio-engine.js","03-copyright-data.js","04-audio-engine.js","05-core-renderer.js","06-navigation.js","07-reading-tools.js","08-launch-controller.js","09-core-depth.js","10-local-profile.js","11-interface-plus.js","12-workspace-tabs.js","13-workbench-tools.js","14-studio-presets.js","15-site-policy.js","16-profile-transfer.js","17-command-tools.js","18-command-shortcuts.js","19-toolbox.js","20-service-worker.js","21-language.js","22-text-comparison.js","23-sha256-checker.js"];
const pages=['ru/index.html','en/index.html'];
let checkedScripts=0;
let checkedIds=0;
let checkedReferences=0;

const checkReferences=(file,html)=>{
    const refs=[...html.matchAll(/\b(?:src|href)=["']([^"']+)["']/gi)].map(match=>match[1]);
    for(const reference of new Set(refs)){
        if(!reference||/^(?:[a-z][a-z0-9+.-]*:|\/\/|#)/i.test(reference))continue;
        let clean;
        try{clean=decodeURIComponent(reference.split(/[?#]/,1)[0]);}
        catch{errors.push('Invalid local URL in '+file+': '+reference);continue;}
        const target=path.resolve(root,path.dirname(file),clean);
        if(!target.startsWith(root+path.sep)&&target!==root)errors.push('Local reference escapes repository in '+file+': '+reference);
        else if(!fs.existsSync(target))errors.push('Missing local reference in '+file+': '+reference);
        else checkedReferences++;
    }
};

for(const page of pages){
    const html=read(page);
    const locale=page.startsWith('en/')?'en':'ru';
    if(!html.startsWith('<!DOCTYPE html>'))errors.push(page+': doctype is missing.');
    if(!html.includes('<html lang="'+locale+'">'))errors.push(page+': language declaration is incorrect.');
    if(!html.includes('<link rel="stylesheet" href="../assets/css/site.css">'))errors.push(page+': external stylesheet is missing.');
    if(html.includes('<style'))errors.push(page+': inline style blocks remain.');
    if(html.split('<script').slice(1).some(tag=>!tag.slice(0,tag.indexOf('>')).includes('src=')))errors.push(page+': inline JavaScript remains.');
    if(html.split('<script').length-1!==jsFiles.length)errors.push(page+': wrong number of external script tags.');
    for(const name of jsFiles)if(!html.includes('src="../assets/js/'+name+'"'))errors.push(page+': missing script '+name+'.');
    const ids=[...html.matchAll(/\bid=["']([^"']+)["']/g)].map(match=>match[1]).filter(id=>!id.includes(String.fromCharCode(36)));
    const duplicates=[...new Set(ids.filter((id,index)=>ids.indexOf(id)!==index))];
    if(duplicates.length)errors.push(page+': duplicate IDs: '+duplicates.join(', '));
    checkedIds+=ids.length;
    checkReferences(page,html);
}

const gateway=read('index.html');
if(!gateway.includes('href="./ru/"')||!gateway.includes('href="./en/"'))errors.push('Language gateway must link to both language versions.');
if(gateway.includes('<style')||gateway.includes('<script'))errors.push('Root language gateway must use external assets.');
checkReferences('index.html',gateway);

const css=read('assets/css/site.css');
if(!css.includes('min-height: 116px')||!css.includes('flex-wrap: nowrap'))errors.push('Stable desktop header layout is missing.');
if(!css.includes('.locale-gateway__main'))errors.push('Language gateway styles are missing.');

for(const file of jsFiles){
    try{new Function(read('assets/js/'+file));checkedScripts++;}
    catch(error){errors.push(file+': '+error.message);}
}
try{new Function(read('sw.js'));}
catch(error){errors.push('sw.js: '+error.message);}
try{JSON.parse(read('manifest.webmanifest'));}
catch(error){errors.push('manifest.webmanifest: '+error.message);}

const language=read('assets/js/21-language.js');
if(!language.includes("document.documentElement.lang === 'en' ? 'en' : 'ru'"))errors.push('Separate fixed language pages are missing.');
if(!language.includes("location.assign(basePath + preference + '/')"))errors.push('Language navigation is missing.');
if(!language.includes("language === 'en' ? '../LICENSE' : '../LICENSE.ru.md'"))errors.push('Language-specific license links are missing.');
for(const phrase of ['СРАВНЕНИЕ','ВЕРСИЯ A','ВЕРСИЯ B','ПРОВЕРКА ФАЙЛА','SHA-256'])if(!language.includes(phrase))errors.push('Missing translation: '+phrase);
if(!read('assets/js/22-text-comparison.js').includes("getElementById('aeon-toolbox-compare-run')"))errors.push('Text comparison tool is missing.');
if(!read('assets/js/23-sha256-checker.js').includes('crypto.subtle.digest'))errors.push('SHA-256 checker is missing.');
if(!read('sw.js').includes("BASE_PATH + 'en/index.html'")||!read('sw.js').includes("BASE_PATH + 'assets/css/site.css'"))errors.push('Offline cache must include both languages and assets.');
for(const file of ['README.ru.md','SECURITY.ru.md','LICENSE','LICENSE.ru.md'])if(!exists(file))errors.push(file+' is missing.');
for(const file of ['.github/workflows/static.yml','.github/workflows/quality.yml'])if(!read(file).includes('paths:'))errors.push(file+': path filters are missing.');
if(!read('.github/workflows/static.yml').includes('upload-pages-artifact@v5.0.1'))errors.push('Pages artifact upload action is missing.');
if(!read('.github/workflows/static.yml').includes('deploy-pages@v5.0.1'))errors.push('Pages deployment action is missing.');

if(errors.length){
    for(const error of errors)console.error('FAIL '+error);
    process.exitCode=1;
}else{
    console.log('Quality checks passed.');
    console.log('External JavaScript files: '+checkedScripts);
    console.log('HTML IDs: '+checkedIds);
    console.log('Local references: '+checkedReferences);
}
