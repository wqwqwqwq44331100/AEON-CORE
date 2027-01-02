import fs from 'node:fs';
import path from 'node:path';

const root=process.cwd();
const errors=[];
const read=file=>fs.readFileSync(path.join(root,file),'utf8');
const exists=file=>fs.existsSync(path.join(root,file));
const jsFiles=["01-core-engine.js","02-studio-engine.js","03-copyright-data.js","04-audio-engine.js","05-core-renderer.js","06-navigation.js","07-reading-tools.js","08-launch-controller.js","09-core-depth.js","10-local-profile.js","11-interface-plus.js","12-workspace-tabs.js","13-workbench-tools.js","14-studio-presets.js","15-site-policy.js","16-profile-transfer.js","17-command-tools.js","18-command-shortcuts.js","19-toolbox.js","20-service-worker.js","21-language.js","22-text-comparison.js","23-sha256-checker.js","24-local-backup.js","25-generation-context.js","26-local-customization.js","27-prompt-library.js","28-ambient-engine.js","29-research-lab.js","30-storyboard-studio.js","31-knowledge-graph.js"];
const cssFiles=["01-foundation.css","02-core-visuals.css","03-archive-dialogs.css","04-audio-workbench.css","05-studio-security.css","06-navigation-workspace.css","07-controls-reading.css","08-launch-visual-effects.css","09-generated-content.css","10-toolbox-local-features.css","11-ambient-engine.css","12-research-storyboard.css","13-knowledge-graph.css"];
const pages=['ru/index.html','en/index.html','uk/index.html'];
const rawTextTags=new Set(['script','style','textarea','title','xmp','iframe','noembed','noframes','noscript']);
const excludedLocalizationTextTags=new Set(['script','style','textarea','code','pre','svg']);
let checkedScripts=0;
let checkedIds=0;
let checkedReferences=0;

const isSpace=char=>char===' '||char==='\t'||char==='\n'||char==='\r'||char==='\f';
const isNameChar=char=>{
    if(!char)return false;
    const code=char.charCodeAt(0);
    return (code>=48&&code<=57)||(code>=65&&code<=90)||(code>=97&&code<=122)||char===':'||char==='-'||char==='_';
};
const findTagEnd=(html,start)=>{
    let quote='';
    for(let index=start+1;index<html.length;index++){
        const char=html[index];
        if(quote){
            if(char===quote)quote='';
        }else if(char==='"'||char==="'"){
            quote=char;
        }else if(char==='>'){
            return index;
        }
    }
    return -1;
};
const parseAttributes=(html,start,end)=>{
    const attributes=Object.create(null);
    let index=start;
    while(index<end){
        while(index<end&&(isSpace(html[index])||html[index]==='/'))index++;
        if(index>=end)break;
        const nameStart=index;
        while(index<end&&!isSpace(html[index])&&html[index]!=='='&&html[index]!=='/'&&html[index]!=='>')index++;
        if(index===nameStart){
            index++;
            continue;
        }
        const name=html.slice(nameStart,index).toLowerCase();
        while(index<end&&isSpace(html[index]))index++;
        let value=true;
        if(html[index]==='='){
            index++;
            while(index<end&&isSpace(html[index]))index++;
            if(html[index]==='"'||html[index]==="'"){
                const quote=html[index++];
                const valueStart=index;
                while(index<end&&html[index]!==quote)index++;
                value=html.slice(valueStart,index);
                if(index<end)index++;
            }else{
                const valueStart=index;
                while(index<end&&!isSpace(html[index])&&html[index]!=='>')index++;
                value=html.slice(valueStart,index);
            }
        }
        if(!Object.hasOwn(attributes,name))attributes[name]=value;
    }
    return attributes;
};
const findRawTextClose=(html,lowerHtml,start,name)=>{
    const marker='</'+name;
    let cursor=start;
    while(cursor<html.length){
        const candidate=lowerHtml.indexOf(marker,cursor);
        if(candidate<0)return null;
        const boundary=html[candidate+marker.length];
        if(boundary==='>'||boundary==='/'||isSpace(boundary)){
            const end=findTagEnd(html,candidate+1);
            if(end>=0)return {start:candidate,end};
        }
        cursor=candidate+marker.length;
    }
    return null;
};
const scanHtml=html=>{
    const lowerHtml=html.toLowerCase();
    const tags=[];
    const scripts=[];
    const issues=[];
    const visibleText=[];
    let cursor=0;
    while(cursor<html.length){
        const opening=html.indexOf('<',cursor);
        if(opening<0){
            if(cursor<html.length)visibleText.push(html.slice(cursor));
            break;
        }
        if(opening>cursor)visibleText.push(html.slice(cursor,opening));
        if(html.startsWith('<!--',opening)){
            const commentEnd=html.indexOf('-->',opening+4);
            const bangCommentEnd=html.indexOf('--!>',opening+4);
            const useBangCommentEnd=bangCommentEnd>=0&&(commentEnd<0||bangCommentEnd<commentEnd);
            const end=useBangCommentEnd?bangCommentEnd:commentEnd;
            if(end<0){
                issues.push('Unclosed HTML comment.');
                break;
            }
            cursor=end+(useBangCommentEnd?4:3);
            continue;
        }
        if(html[opening+1]==='!'||html[opening+1]==='?'){
            const declarationEnd=findTagEnd(html,opening);
            if(declarationEnd<0){
                issues.push('Unclosed HTML declaration.');
                break;
            }
            cursor=declarationEnd+1;
            continue;
        }
        let nameStart=opening+1;
        if(html[nameStart]==='/')nameStart++;
        let nameEnd=nameStart;
        while(nameEnd<html.length&&isNameChar(html[nameEnd]))nameEnd++;
        if(nameEnd===nameStart){
            cursor=opening+1;
            continue;
        }
        const closing=html[opening+1]==='/';
        const name=html.slice(nameStart,nameEnd).toLowerCase();
        const tagEnd=findTagEnd(html,opening);
        if(tagEnd<0){
            issues.push('Unclosed HTML tag: '+name+'.');
            break;
        }
        if(closing){
            cursor=tagEnd+1;
            continue;
        }
        const attributes=parseAttributes(html,nameEnd,tagEnd);
        tags.push({name,attributes});
        if(rawTextTags.has(name)){
            const contentStart=tagEnd+1;
            const close=findRawTextClose(html,lowerHtml,contentStart,name);
            if(!close){
                issues.push('Unclosed raw-text element: '+name+'.');
                break;
            }
            const rawContent=html.slice(contentStart,close.start);
            if(!excludedLocalizationTextTags.has(name))visibleText.push(rawContent);
            if(name==='script')scripts.push({attributes,source:rawContent});
            cursor=close.end+1;
        }else{
            cursor=tagEnd+1;
        }
    }
    return {tags,scripts,issues,visibleText};
};
const htmlRecoveryProbe=scanHtml('<!-- comment ends with bang --!><script>window.probe = true;</script data-probe><div id="after-html-recovery"></div>');
const localizationTextProbe=scanHtml('<title>English title</title><script>const hidden = \'РУССКИЙ\';</script><div>Visible English text</div>');
if(localizationTextProbe.visibleText.join(' ').includes('РУССКИЙ')||!localizationTextProbe.visibleText.join(' ').includes('English title')||!localizationTextProbe.visibleText.join(' ').includes('Visible English text'))errors.push('HTML parser localization text extraction is incorrect.');
if(htmlRecoveryProbe.issues.length||htmlRecoveryProbe.scripts.length!==1||!htmlRecoveryProbe.tags.some(tag=>tag.name==='div'&&tag.attributes.id==='after-html-recovery'))errors.push('Browser-compatible HTML comment and raw-text closing-tag parsing is missing.');
const checkLabels=(file,html,parsed)=>{
    const labels=[...html.matchAll(/<label\b([^>]*)>([\s\S]*?)<\/label\s*>/gi)];
    const labelable=new Set(['input','select','textarea','button','meter','output','progress']);
    for(const match of labels){
        const forMatch=match[1].match(/\bfor\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/i);
        const targetId=forMatch?(forMatch[1]??forMatch[2]??forMatch[3]):'';
        const target=targetId&&parsed.tags.some(tag=>tag.attributes.id===targetId&&labelable.has(tag.name));
        const nested=/<(?:input|select|textarea|button|meter|output|progress)\b/i.test(match[2]);
        if(!target&&!nested)errors.push(file+': label is not associated with a labelable form control: '+match[0].slice(0,180));
    }
};

const checkReferences=(file,parsed)=>{
    for(const tag of parsed.tags){
        for(const attribute of ['src','href']){
            const reference=tag.attributes[attribute];
            if(typeof reference!=='string'||!reference)continue;
            const colon=reference.indexOf(':');
            const slash=reference.indexOf('/');
            if(reference.startsWith('//')||reference.startsWith('#')||(colon>=0&&(slash<0||colon<slash)))continue;
            let clean=reference;
            for(const delimiter of ['?','#']){
                const position=clean.indexOf(delimiter);
                if(position>=0)clean=clean.slice(0,position);
            }
            try{
                clean=decodeURIComponent(clean);
            }catch{
                errors.push('Invalid local URL in '+file+': '+reference);
                continue;
            }
            const target=path.resolve(root,path.dirname(file),clean);
            if(!target.startsWith(root+path.sep)&&target!==root)errors.push('Local reference escapes repository in '+file+': '+reference);
            else if(!fs.existsSync(target))errors.push('Missing local reference in '+file+': '+reference);
            else checkedReferences++;
        }
    }
};

for(const page of pages){
    const html=read(page);
    const parsed=scanHtml(html);
    const locale=page.startsWith('en/')?'en':page.startsWith('uk/')?'uk':'ru';
    if(!html.startsWith('<!DOCTYPE html>'))errors.push(page+': doctype is missing.');
    const rootTag=parsed.tags.find(tag=>tag.name==='html');
    if(!rootTag||rootTag.attributes.lang!==locale)errors.push(page+': language declaration is incorrect.');
    const actualStylesheets=parsed.tags.filter(tag=>tag.name==='link'&&tag.attributes.rel==='stylesheet').map(tag=>tag.attributes.href);
    const expectedStylesheets=cssFiles.map(file=>'../assets/css/'+file).concat(['../assets/css/14-aeon-axis.css?v=20270102-axis-v2']);
    if(JSON.stringify(actualStylesheets)!==JSON.stringify(expectedStylesheets))errors.push(page+': ordered CSS modules are missing or out of sequence.');
    const expectedManifest=locale==='en'?'../manifest.en.webmanifest':locale==='uk'?'../manifest.uk.webmanifest':'../manifest.webmanifest';
    if(!parsed.tags.some(tag=>tag.name==='link'&&tag.attributes.rel==='manifest'&&tag.attributes.href===expectedManifest))errors.push(page+': language-specific web manifest is missing.');
    if(parsed.tags.some(tag=>tag.name==='style'))errors.push(page+': inline style blocks remain.');
    if(parsed.issues.length)for(const issue of parsed.issues)errors.push(page+': '+issue);
    const externalScripts=parsed.scripts.filter(script=>typeof script.attributes.src==='string');
    if(externalScripts.length!==jsFiles.length)errors.push(page+': expected '+jsFiles.length+' external JavaScript files, found '+externalScripts.length+'.');
    for(const script of parsed.scripts){
        if(!Object.hasOwn(script.attributes,'src')){
            const type=String(script.attributes.type||'').trim().toLowerCase();
            if(type==='application/json'||type==='application/ld+json')continue;
            try{
                new Function(script.source);
                checkedScripts++;
            }catch(error){
                errors.push(page+': inline JavaScript: '+error.message);
            }
        }
    }
    for(const name of jsFiles){
        const expectedSource=name==='01-core-engine.js'?'../assets/js/01-core-engine.js?v=20270102-semantic-core-v1':name==='05-core-renderer.js'?'../assets/js/05-core-renderer.js?v=20270101-writing-modes-v9':name==='21-language.js'?'../assets/js/21-language.js?v=20270102-axis-semantic-v5':'../assets/js/'+name;
        if(!parsed.scripts.some(script=>script.attributes.src===expectedSource))errors.push(page+': missing script '+name+'.');
    }
    const ids=parsed.tags.map(tag=>tag.attributes.id).filter(value=>typeof value==='string'&&!value.includes(String.fromCharCode(36)));
    const duplicates=[...new Set(ids.filter((id,index)=>ids.indexOf(id)!==index))];
    if(duplicates.length)errors.push(page+': duplicate IDs: '+duplicates.join(', '));
    checkedIds+=ids.length;
    checkReferences(page,parsed);
    checkLabels(page,html,parsed);
    if(locale==='en'){
        const visibleSource=parsed.visibleText.join(' ');
        if(/[А-Яа-яЁёІіЇїЄєҐґ]/.test(visibleSource))errors.push('en/index.html: Russian text remains in the static English interface.');
        for(const tag of parsed.tags)for(const attribute of ['placeholder','title','aria-label','aria-description','aria-valuetext','alt','data-topic']){
            const value=tag.attributes[attribute];
            if(typeof value==='string'&&/[А-Яа-яЁёІіЇїЄєҐґ]/.test(value))errors.push('en/index.html: Russian text remains in '+attribute+' attribute: '+value.slice(0,100));
        }
    }
}

const recoveryPage=scanHtml(read('404.html'));
if(!recoveryPage.tags.some(tag=>tag.name==='html'&&tag.attributes.lang==='uk')||!recoveryPage.tags.some(tag=>tag.name==='meta'&&tag.attributes.name==='robots'&&tag.attributes.content==='noindex,follow')||!recoveryPage.tags.some(tag=>tag.name==='a'&&tag.attributes.href==='./uk/'))errors.push('404 page must be a Ukrainian noindex recovery page with an exact relative Ukrainian locale link.');
for(const locale of ['uk','ru','en'])if(!recoveryPage.tags.some(tag=>tag.name==='a'&&tag.attributes.href==='./'+locale+'/'))errors.push('404 page must link to the '+locale+' language route.');
const gateway=read('index.html');
const gatewayParsed=scanHtml(gateway);
if(!gatewayParsed.tags.some(tag=>tag.name==='a'&&tag.attributes.href==='./uk/'))errors.push('Language gateway must link to the Ukrainian page.');
if(!gatewayParsed.tags.some(tag=>tag.name==='a'&&tag.attributes.href==='./ru/'))errors.push('Language gateway must link to the Russian page.');
if(!gatewayParsed.tags.some(tag=>tag.name==='a'&&tag.attributes.href==='./en/'))errors.push('Language gateway must link to the English page.');
if(gatewayParsed.tags.some(tag=>tag.name==='style'||tag.name==='script'))errors.push('Root language gateway must use external assets.');
const gatewayStylesheets=gatewayParsed.tags.filter(tag=>tag.name==='link'&&tag.attributes.rel==='stylesheet').map(tag=>tag.attributes.href);
if(JSON.stringify(gatewayStylesheets)!==JSON.stringify(cssFiles.map(file=>'./assets/css/'+file)))errors.push('Root language gateway must load all CSS modules in order.');
if(gatewayParsed.issues.length)for(const issue of gatewayParsed.issues)errors.push('index.html: '+issue);
checkReferences('index.html',gatewayParsed);

for(const file of cssFiles)if(!exists('assets/css/'+file))errors.push('Missing CSS module: '+file+'.');
const css=cssFiles.map(file=>read('assets/css/'+file)).join('\n');
if(!css.includes('min-height: 116px')||!css.includes('flex-wrap: nowrap'))errors.push('Stable desktop header layout is missing.');
if(!css.includes('.locale-gateway__main'))errors.push('Language gateway styles are missing.');

for(const file of jsFiles){
    try{
        new Function(read('assets/js/'+file));
        checkedScripts++;
    }catch(error){
        errors.push(file+': '+error.message);
    }
}
try{
    new Function(read('sw.js'));
}catch(error){
    errors.push('sw.js: '+error.message);
}
for(const [file,language,startUrl] of [['manifest.webmanifest','ru','./ru/'],['manifest.en.webmanifest','en','./en/'],['manifest.uk.webmanifest','uk','./uk/']]){
    try{
        const manifest=JSON.parse(read(file));
        if(manifest.lang!==language||manifest.start_url!==startUrl||manifest.scope!=='./')errors.push(file+': language, start URL, or scope is incorrect.');
    }catch(error){
        errors.push(file+': '+error.message);
    }
}

const language=read('assets/js/21-language.js');
if(!language.includes("['en','uk'].includes(document.documentElement.lang) ? document.documentElement.lang : 'ru'"))errors.push('Separate fixed language pages are missing.');
if(!language.includes('["Универсальная студия знаний","Universal Knowledge Studio"]')||!language.includes('["Универсальная студия знаний","Універсальна студія знань"]'))errors.push('Ukrainian and English Universal Knowledge Studio heading translations are missing.');
for(const page of pages){
    const expectedHeading=page==='en/index.html'?'<h2 class="studio-title">Universal Knowledge Studio</h2>':'<h2 class="studio-title">Универсальная студия знаний</h2>';
    if(!read(page).includes(expectedHeading))errors.push(page+': Universal Knowledge Studio heading is missing.');
}
if(!language.includes("location.assign(basePath + preference + '/')"))errors.push('Language navigation is missing.');
if(!language.includes("element.querySelectorAll('*').forEach(translateAttributes);"))errors.push('Dynamic language translation must process descendant attributes.');
if(!language.includes('const addedElements = new Set();')||!language.includes('changedAttributes.forEach(translateAttributes);'))errors.push('Dynamic language observer must deduplicate inserted subtrees and process attribute mutations directly.');
const primaryStudio=read('assets/js/02-studio-engine.js');
if(!read('assets/js/01-core-engine.js').includes("document.documentElement.lang === 'uk'")||!read('assets/js/01-core-engine.js').includes("if (window.AEON_LANG === 'uk')"))errors.push('Core content and philosophy context must have a native Ukrainian generation path.');
if(!primaryStudio.includes("if (window.AEON_LANG === 'uk')")||!primaryStudio.includes("Теза: "))errors.push('Studio composer must provide native Ukrainian prose for every writing style.');
const nativeStudioStart=primaryStudio.indexOf("if (window.AEON_LANG === 'uk')");
const nativeStudioEnd=primaryStudio.indexOf("if (window.AEON_LANG === 'en')",nativeStudioStart);
const nativeStudioBranch=primaryStudio.slice(nativeStudioStart,nativeStudioEnd);
for(const tone of ['meditative','dialectical','existential','analytical','poetic'])if(!nativeStudioBranch.includes(tone+':'))errors.push('Native Ukrainian Studio style is missing: '+tone+'.');
if(nativeStudioStart<0||nativeStudioEnd<nativeStudioStart||!nativeStudioBranch.includes('Перший рівень аналізу'))errors.push('Native Ukrainian Studio output architecture is incomplete.');

if(!read('assets/js/25-generation-context.js').includes("const ukrainianText = new Map(")||!read('assets/js/25-generation-context.js').includes("ukrainianText.get(ru)"))errors.push('Generation context output must use native Ukrainian source text.');
if(!read('assets/js/27-prompt-library.js').includes('const ukrainianPrompts = ')||!read('assets/js/27-prompt-library.js').includes("item[5]"))errors.push('Prompt library must use native Ukrainian topic prompts.');

if(!primaryStudio.includes("const ukrainian = window.AEON_LANG === 'uk';")||!primaryStudio.includes("language:english?'en':ukrainian?'uk':'ru'")||!primaryStudio.includes("ВНУТРІШНЯ АТРИБУЦІЯ"))errors.push('Primary Studio generator must localize Ukrainian content, attribution, and generation events.');
const studioRenderer=read('assets/js/05-core-renderer.js');
const studioBuildStart=studioRenderer.indexOf('const buildMaterialSource = (topic, key, version) => {');
const studioEnglishBranch=studioRenderer.indexOf("if (window.AEON_LANG === 'en')",studioBuildStart);
const studioToneDeclaration=studioRenderer.indexOf('const tone = toneSelect.value',studioBuildStart);
const studioRussianBranch=studioRenderer.indexOf('const p = profiles[key] || profiles.general;',studioBuildStart);
const studioRenderStart=studioRenderer.indexOf('function renderWithFormat()');
const studioRenderTone=studioRenderer.indexOf('const tone = toneSelect.value || \'explainer\';',studioRenderStart);
if(studioBuildStart<0||studioEnglishBranch<0||studioToneDeclaration<studioBuildStart||studioToneDeclaration>studioEnglishBranch||studioRussianBranch<studioToneDeclaration||studioRenderStart<0||studioRenderTone<studioRenderStart)errors.push('Studio tone must be initialized in both the profile builder and the renderer.');
if(!studioRenderer.includes('VISUAL INTERPRETATION •')||!studioRenderer.includes('ВІЗУАЛЬНА ІНТЕРПРЕТАЦІЯ •')||!studioRenderer.includes('const styleOpenings={')||!studioRenderer.includes('Проблема «')||!studioRenderer.includes('Запитання «')||!studioRenderer.includes('Аналіз теми «')||!studioRenderer.includes('Ідея «')||!studioRenderer.includes("english ? '★ IN VAULT' : ukrainian ? '★ У СЕЙФІ'")||!studioRenderer.includes("english ? {orbital:'Orbital geometry'"))errors.push('Studio-generated labels must use the active interface language.');
if(!language.includes("['РЕЖИМ ЧТЕНИЯ','READING MODE']"))errors.push('English reading-mode translations are incomplete.');
if(!language.includes("language === 'en' ? 'RUSSIAN' : language === 'uk' ? 'РОСІЙСЬКА' : 'РУССКИЙ'"))errors.push('Language selector options are not localized.');
if(!language.includes("language === 'en' ? 'UKRAINIAN' : language === 'ru' ? 'УКРАИНСКИЙ' : 'УКРАЇНСЬКА'"))errors.push('Ukrainian language selector option is not localized.');
if(!language.includes('const replaceUkrainianFragments = value => {')||!language.includes('ukrainianDictionary = new Map('))errors.push('Ukrainian phrase translation engine is missing.');
if(!language.includes('const revealPage = () => {')||!language.includes('core.childElementCount > 0')||!language.includes("requestAnimationFrame(() => requestAnimationFrame(() => root.classList.remove('aeon-language-pending')))"))errors.push('English language gate must wait until the core block is rendered and translated.');
for(const pair of ["['ИНСТРУМЕНТЫ','TOOLS']","['ФОРМАТ МАТЕРИАЛА','CONTENT FORMAT']","['симв.','chars']","Up to 4,000 characters.","AEON CORE assembles material from built-in subject templates"])if(!language.includes(pair))errors.push('English dynamic interface translations are incomplete: '+pair+'.');
for(const pair of ["['СЛОВА','WORDS']","['СИМВОЛЫ','CHARACTERS']","['АБЗАЦЫ','PARAGRAPHS']","['символов','characters']"])if(!language.includes(pair))errors.push('English reading statistics translations are incomplete: '+pair+'.');
if(!language.includes("language === 'en' ? '../LICENSE' : language === 'uk' ? '../docs/uk/legal/LICENSE.md' : '../docs/ru/legal/LICENSE.md'"))errors.push('Language-specific license links are missing.');
for(const phrase of ['СРАВНЕНИЕ','ВЕРСИЯ A','ВЕРСИЯ B','ПРОВЕРКА ФАЙЛА','SHA-256'])if(!language.includes(phrase))errors.push('Missing translation: '+phrase);
if(!read('assets/js/22-text-comparison.js').includes("getElementById('aeon-toolbox-compare-run')"))errors.push('Text comparison tool is missing.');
if(!read('assets/js/23-sha256-checker.js').includes('crypto.subtle.digest'))errors.push('SHA-256 checker is missing.');
const serviceWorker=read('sw.js');
if(!serviceWorker.includes("BASE_PATH + 'assets/js/28-ambient-engine.js'"))errors.push('Visual motion engine is missing from the offline cache.');
for(const file of ['29-research-lab.js','30-storyboard-studio.js'])if(!serviceWorker.includes("BASE_PATH + 'assets/js/"+file+"'"))errors.push(file+' is missing from the offline cache.');
if(!serviceWorker.includes("BASE_PATH + 'assets/css/12-research-storyboard.css'"))errors.push('Research and storyboard styles are missing from the offline cache.');
if(!serviceWorker.includes("const CACHE_NAME = 'aeon-core-shell-v56'")||!serviceWorker.includes("BASE_PATH + 'en/index.html'")||!serviceWorker.includes("BASE_PATH + 'uk/index.html'")||!serviceWorker.includes("BASE_PATH + 'manifest.en.webmanifest'")||!serviceWorker.includes("BASE_PATH + 'manifest.uk.webmanifest'")||!serviceWorker.includes("BASE_PATH + 'assets/js/24-local-backup.js'"))errors.push('Offline cache must include all language versions, manifests, and the current cache version.');
for(const file of cssFiles)if(!serviceWorker.includes("BASE_PATH + 'assets/css/"+file))errors.push('CSS module is missing from the offline cache: '+file+'.');
if(serviceWorker.includes('assets/css/site.css'))errors.push('The old monolithic stylesheet remains in the offline cache.');
if(!read('assets/js/19-toolbox.js').includes("localStorage.setItem(draftKey,editor.value)"))errors.push('Editor draft persistence is missing.');
if(!read('assets/js/19-toolbox.js').includes('restoreFocusState'))errors.push('Focus timer restoration is missing.');
const toolboxSource=read('assets/js/19-toolbox.js');
if(!toolboxSource.includes('aeon_core_toolbox_active_tab_v1')||!toolboxSource.includes("event.key === 'ArrowRight'")||!toolboxSource.includes("event.key === 'Home'")||!toolboxSource.includes("next.click()")||!toolboxSource.includes("label ? label.id : ''"))errors.push('Toolbox tab persistence and accessible keyboard navigation are missing.');
if(!toolboxSource.includes("'ONLINE'")||!toolboxSource.includes("'OFFLINE'")||!toolboxSource.includes('No notes yet. Create your first note.')||!toolboxSource.includes('Could not import file: '))errors.push('Toolbox dynamic English localization is incomplete.');
if(!toolboxSource.includes('paragraphs +')||!toolboxSource.includes('sentences +')||!toolboxSource.includes('Array.from(value).length'))errors.push('Expanded editor statistics are missing.');
if(!css.includes('#aeon-toolbox-dialog{position:fixed;inset:0;margin:auto')||!css.includes('aeon-toolbox-arrive')||!css.includes('aeon-toolbox-panel-enter'))errors.push('Centered and animated toolbox dialog styling is missing.');
if(!css.includes('.aeon-toolbox-tabs{position:relative;z-index:20;isolation:isolate;display:flex;flex:initial;align-items:center;justify-content:flex-start;flex-wrap:nowrap;min-width:0;min-height:58px;height:58px;overflow-x:auto;overflow-y:hidden')||!css.includes('#aeon-toolbox-dialog[open]{display:grid!important;grid-template-rows:auto minmax(58px,auto) minmax(0,1fr) auto')||!css.includes('.aeon-toolbox-head{position:relative;z-index:1;min-width:0;min-height:82px;pointer-events:none}')||!css.includes('.aeon-toolbox-head .aeon-toolbox-close{pointer-events:auto}'))errors.push('Expanded toolbox tabs must remain above the decorative header, preserve the close control, and occupy a dedicated grid row.');
if(!css.includes('@keyframes aeon-toolbox-arrive{from{opacity:0}to{opacity:1}}')||css.includes('.aeon-toolbox-tab:hover{border-color:rgba(0,230,255,.42);transform:translateY(-1px)}'))errors.push('Toolbox entrance and tab hover effects must not shift pointer target geometry.');
if(!read('assets/js/24-local-backup.js').includes('indexedDB.open'))errors.push('Local IndexedDB backup manager is missing.');
const backup=read('assets/js/24-local-backup.js');
if(!backup.includes('const maxSnapshots = 8')||!backup.includes("vault.enc===true")&&!backup.includes("vault.enc === true")||!backup.includes('SHA-256'))errors.push('Local backup retention, encrypted-vault filtering, or checksum validation is missing.');
if(!backup.includes('const ukrainianCopy=new Map(')||!backup.includes("const label=(ru,en,uk)=>language()==='en'?en:language()==='uk'?(uk??ukrainianCopy.get(ru)??ru):ru;")||!backup.includes("label('ТОЛЬКО ЛОКАЛЬНО','LOCAL ONLY','ЛИШЕ ЛОКАЛЬНО')")||!backup.includes("setStatus(language()==='uk' ? 'Дані відновлено.")||!backup.includes("language()==='en' ? 'Data restored."))errors.push('Local backup manager must provide native Ukrainian labels, errors, and status text.');
if(!exists('scripts/browser-smoke.mjs'))errors.push('Chromium browser smoke tests are missing.');
if(!read('sw.js').includes("const CACHE_NAME = 'aeon-core-shell-v56'"))errors.push('Service worker cache version was not updated.');
for(const page of pages)if(!read(page).includes('AEON CORE SUBSYSTEM © 2026–2027'))errors.push(page+': current copyright range is missing.');
if(!read('humans.txt').includes('Languages: Ukrainian, Russian, English'))errors.push('Project metadata must list all three supported languages.');
if(!read('sitemap.xml').includes('<lastmod>2027-01-01</lastmod>'))errors.push('Sitemap must reflect the 2027 release date.');
if(!read('assets/js/10-local-profile.js').includes('aeon-core-rights-2027-01'))errors.push('Copyright consent version must match the 2027 notice.');
if(!css.includes('.aeon-backup-panel'))errors.push('Local backup manager styles are missing.');
if(!read('assets/js/25-generation-context.js').includes('window.AEON_BUILD_CONTEXT'))errors.push('Extended generation context is missing.');
if(!read('assets/js/25-generation-context.js').includes('STAKEHOLDER PERSPECTIVES')||!read('assets/js/25-generation-context.js').includes('EVIDENCE VERIFICATION PLAN'))errors.push('Extended generation sections are missing.');
if(!read('assets/js/26-local-customization.js').includes('AEON_CORE_PORTABLE_PROFILE'))errors.push('Portable customization profile is missing.');
if(!read('assets/js/27-prompt-library.js').includes('IDEA AND QUESTION LIBRARY'))errors.push('Topic and question library is missing.');
const researchLab=read('assets/js/29-research-lab.js');
const storyboardStudio=read('assets/js/30-storyboard-studio.js');
if(!researchLab.includes("['en','uk'].includes(window.AEON_LANG)?window.AEON_LANG")||!researchLab.includes("uk:{")||!researchLab.includes("ПАСПОРТ ДОСЛІДЖЕННЯ")||!researchLab.includes("Дослідницьке запитання"))errors.push('Research laboratory must use native Ukrainian copy, output headings, and a stable locale resolver.');
if(!storyboardStudio.includes("['en','uk'].includes(window.AEON_LANG)?window.AEON_LANG")||!storyboardStudio.includes("uk:[")||!storyboardStudio.includes("ВИРОБНИЧА КАРТА")||!storyboardStudio.includes("generatedVariation")||!storyboardStudio.includes('create(true,generatedVariation)')||!storyboardStudio.includes('selectedVariation*3+subject.length'))errors.push('Storyboard studio must use native Ukrainian scenes, preserve the generated variation seed, and safely regenerate untouched localized drafts.');
if(!read('assets/js/26-local-customization.js').includes("window.AEON_LANG==='uk'?'uk':'ru'")||!read('assets/js/26-local-customization.js').includes("title:'Налаштування інтерфейсу'"))errors.push('Customization panel must provide native Ukrainian labels.');
if(!read('assets/js/27-prompt-library.js').includes("copy[window.AEON_LANG==='uk'?'uk':english()?'en':'ru']")||!read('assets/js/27-prompt-library.js').includes("БІБЛІОТЕКА ІДЕЙ І ЗАПИТАНЬ"))errors.push('Prompt library must provide native Ukrainian categories and labels.');
if(!read('assets/js/01-core-engine.js').includes("if (window.AEON_LANG === 'uk')"))errors.push('Philosophy context must render native Ukrainian headings and exports.');

if(!researchLab.includes('RESEARCH DESIGN BRIEF')||!researchLab.includes('ПАСПОРТ ИССЛЕДОВАНИЯ')||!researchLab.includes('LITERATURE REVIEW MAP')||!researchLab.includes('КАРТА ЛИТЕРАТУРНОГО ОБЗОРА'))errors.push('Research laboratory language generation modes are incomplete.');
if(!storyboardStudio.includes('AEON CORE STORYBOARD')||!storyboardStudio.includes('РАСКАДРОВКА AEON CORE')||!storyboardStudio.includes('PRODUCTION MAP')||!storyboardStudio.includes('ПРОИЗВОДСТВЕННАЯ КАРТА'))errors.push('Storyboard studio language output is incomplete.');
const knowledgeGraph=read('assets/js/31-knowledge-graph.js');
if(!knowledgeGraph.includes("AEON_CORE_KNOWLEDGE_GRAPH")||!knowledgeGraph.includes('renderGraph')||!knowledgeGraph.includes('sendToStudio')||!knowledgeGraph.includes('aeon:preferences-imported'))errors.push('Local knowledge map, editing, Studio transfer, or backup restoration is missing.');
if(!knowledgeGraph.includes("tab:'KNOWLEDGE MAP'")||!knowledgeGraph.includes("tab:'МАПА ЗНАНЬ'"))errors.push('Knowledge map localization is incomplete.');
if(!read('sw.js').includes("BASE_PATH + 'assets/js/31-knowledge-graph.js'")||!read('sw.js').includes("BASE_PATH + 'assets/css/13-knowledge-graph.css'")||!read('sw.js').includes("aeon-core-shell-v56"))errors.push('Knowledge map assets or current offline cache version are missing.');
const rightsRegister=read('AEON_CORE_Asset_Rights_Register_2027-01-01.html');
if(!exists('AEON_CORE_Asset_Rights_Register_2027-01-01.png')||!rightsRegister.includes('src="AEON_CORE_Asset_Rights_Register_2027-01-01.png"')||!rightsRegister.includes('src="icon.svg"')||!rightsRegister.includes('figcaption'))errors.push('Rights register must load the original logo and signed image with a caption.');
const axisFontBytes=fs.readFileSync(path.join(root,'assets/fonts/AEON-Axis-Regular.woff2'));
if(axisFontBytes.toString('ascii',0,4)!=='wOF2'||axisFontBytes.readUInt32BE(8)!==axisFontBytes.length)errors.push('AEON Axis WOFF2 signature or declared file length is invalid.');
const fontRightsRegister=read('AEON_CORE_Font_Rights_Register_2027-01-02.html');
if(!exists('assets/css/14-aeon-axis.css')||!exists('assets/fonts/AEON-Axis-Regular.woff2')||!fontRightsRegister.includes('AEON Axis')||!fontRightsRegister.includes('Ivan Rozumnyi')||!fontRightsRegister.includes('AEON_CORE_Font_Rights_Register_2027-01-02.svg'))errors.push('The original AEON Axis typeface and its rights register are incomplete.');
if(!serviceWorker.includes("BASE_PATH + 'assets/fonts/AEON-Axis-Regular.woff2?v=20270102-axis-v2'"))errors.push('The AEON Axis font file is missing from the offline cache.');
if(!serviceWorker.includes("BASE_PATH + 'AEON_CORE_Asset_Rights_Register_2027-01-01.png'"))errors.push('The signature image is missing from the offline cache.');
const ambientSource=read('assets/js/28-ambient-engine.js');
for(const scene of ['spiral','constellation','ribbons'])if(!ambientSource.includes("'"+scene+"'"))errors.push('Ambient engine scene is missing: '+scene+'.');
if(!read('assets/js/25-generation-context.js').includes('CAUSAL PATHWAY MAP')||!read('assets/js/25-generation-context.js').includes('КАРТА'))errors.push('Expanded causal analysis generation is missing.');
if(/[А-Яа-яЁёІіЇїЄєҐґ]/.test(read('en/index.html')))errors.push('English HTML contains untranslated Cyrillic text.');
for(const pair of [['docs/en/README.md','docs/ru/README.md','docs/uk/README.md'],['docs/en/legal/SECURITY.md','docs/ru/legal/SECURITY.md','docs/uk/legal/SECURITY.md'],['docs/en/legal/LICENSE.md','docs/ru/legal/LICENSE.md','docs/uk/legal/LICENSE.md']])for(const file of pair)if(!exists(file))errors.push(file+' is missing from the canonical language folders.');
if(!read('docs/en/README.md').includes('Research laboratory')||!read('docs/ru/README.md').includes('Исследовательская лаборатория')||!read('docs/uk/README.md').includes('Дослідницька лабораторія')||!read('docs/en/README.md').includes('Storyboard studio')||!read('docs/ru/README.md').includes('Студия раскадровки')||!read('docs/uk/README.md').includes('розкадрування'))errors.push('Trilingual documentation does not describe the new generators.');
const russianManifest=JSON.parse(read('manifest.webmanifest'));
const englishManifest=JSON.parse(read('manifest.en.webmanifest'));
const ukrainianManifest=JSON.parse(read('manifest.uk.webmanifest'));
if(russianManifest.lang!=='ru'||englishManifest.lang!=='en'||ukrainianManifest.lang!=='uk'||ukrainianManifest.start_url!=='./uk/'||!/[А-Яа-яЁё]/.test(russianManifest.description)||/[А-Яа-яЁёІіЇїЄєҐґ]/.test(englishManifest.description)||!/[А-Яа-яЁёІіЇїЄєҐґ]/.test(ukrainianManifest.description))errors.push('Language-specific PWA manifest metadata is incomplete.');
if(!read('ru/index.html').includes('<html lang="ru">')||!read('en/index.html').includes('<html lang="en">')||!read('uk/index.html').includes('<html lang="uk">'))errors.push('Language-specific HTML document declarations are incomplete.');
if(!read('index.html').includes('href="./uk/"')||!read('index.html').includes('href="./ru/"')||!read('index.html').includes('href="./en/"'))errors.push('The language gateway must expose all language pages.');
const markdownHeadingCount=value=>(value.match(/^#{1,3}\s/gm)||[]).length;
const numberedHeadingCount=value=>(value.match(/^\d+\.\s+[A-ZА-ЯЁ]/gm)||[]).length;
for(const pair of [['docs/en/README.md','docs/ru/README.md'],['docs/en/legal/SECURITY.md','docs/ru/legal/SECURITY.md']])if(markdownHeadingCount(read(pair[0]))!==markdownHeadingCount(read(pair[1])))errors.push(pair[0]+' and '+pair[1]+' have different document section counts.');
if(numberedHeadingCount(read('docs/en/legal/LICENSE.md'))!==numberedHeadingCount(read('docs/ru/legal/LICENSE.md')))errors.push('English and Russian project license sections are not aligned.');
const allowedRussianLabels=/Русский|РУССКИЙ|Українська|УКРАЇНСЬКА/g;
for(const file of ['README.md','SECURITY.md','LICENSE','manifest.en.webmanifest'])if(/[А-Яа-яЁёІіЇїЄєҐґ]/.test(read(file).replace(allowedRussianLabels,'')))errors.push(file+' contains untranslated Russian text.');
if(!read('README.md').includes('РУССКИЙ')||!read('SECURITY.md').includes('[Русский]'))errors.push('English documentation must retain explicit links to the Russian language resources.');
for(const file of ['docs/ru/README.md','docs/ru/legal/SECURITY.md','docs/ru/legal/LICENSE.md','manifest.webmanifest'])if(!/[А-Яа-яЁёІіЇїЄєҐґ]/.test(read(file)))errors.push(file+' is missing its Russian-language content.');
const ambientEngine=read('assets/js/28-ambient-engine.js');
if(!ambientEngine.includes('aeon_core_motion_engine_v1')||!ambientEngine.includes('requestAnimationFrame')||!ambientEngine.includes('prefers-reduced-motion')||!ambientEngine.includes('aeon:languagechange'))errors.push('Visual motion engine, local persistence, or reduced-motion support is missing.');
if(!ambientEngine.includes("uk:{kicker:'AEON / АТМОСФЕРНИЙ РУШІЙ'")||!ambientEngine.includes("РУХ ПРИЗУПИНЕНО"))errors.push('Visual motion engine must provide native Ukrainian controls and status messages.');
if(!read('assets/css/11-ambient-engine.css').includes('.aeon-motion-deck')||!read('assets/css/11-ambient-engine.css').includes('aeon-motion-reveal'))errors.push('Visual motion engine styles and reveal transitions are missing.');
if(!read('assets/js/26-local-customization.js').includes('normalizeMotionTransfer')||!read('assets/js/26-local-customization.js').includes('aeon_core_motion_engine_v1'))errors.push('Portable profiles must validate and transfer visual motion settings.');
for(const page of pages)if(!read(page).includes('25-generation-context.js'))errors.push(page+': extended generation context script is not loaded.');
if(!read('assets/js/05-core-renderer.js').includes('window.AEON_BUILD_CONTEXT'))errors.push('Core generator is not connected to the extended context module.');
if(!read('assets/js/01-core-engine.js').includes('if (!currentBlock) draw();'))errors.push('Core generator does not initialize a missing current block synchronously.');
if(!read('assets/js/05-core-renderer.js').includes('window.AEON_GENERATE_STUDIO = renderWithFormat'))errors.push('Studio generator entry point is missing.');
if(!read('assets/js/02-studio-engine.js').includes("if (window.AEON_LANG === 'uk') {")||!read('assets/js/02-studio-engine.js').includes("ВНУТРІШНЯ АТРИБУЦІЯ")||!read('assets/js/02-studio-engine.js').includes("ГОТОВО • ${studioWordCount} СЛІВ"))errors.push('Primary Studio output must generate native Ukrainian text, attribution, and status labels.');
if(!researchLab.includes("const locale={")||!researchLab.includes("Дослідницьке запитання")||researchLab.includes("window.AEON_TRANSLATE(output.value,'uk')")||!storyboardStudio.includes("uk:{")||!storyboardStudio.includes("Мета: послідовно пояснити складну тему зрозумілою візуальною мовою.")||!storyboardStudio.includes("output.value=sections.join('\\n')"))errors.push('Research and storyboard exports must provide complete native Ukrainian localization.');
if(!researchLab.includes("['focused','Вузька предметна галузь']")||researchLab.includes('Вузька предметна область'))errors.push('Research Lab focused scope must use standard Ukrainian terminology.');
if(!researchLab.includes('generatedMode')||!researchLab.includes("window.addEventListener('aeon:languagechange',()=>{")||!researchLab.includes("output.addEventListener('input',()=>{if(output.value!==generatedOutput)generatedOutput='';save();})"))errors.push('Research Lab must refresh only generated, unedited output after a locale change.');
const readingTools=read('assets/js/07-reading-tools.js');
if(!readingTools.includes('const updateReaderLanguage=')||!readingTools.includes("window.addEventListener('aeon:languagechange',updateReaderLanguage)")||!readingTools.includes('updateStatsLabels()')||!readingTools.includes("openButton.setAttribute('aria-label',openButton.title)")||!readingTools.includes("downloadButton.setAttribute('aria-label',downloadButton.title)"))errors.push('Reading Tools must refresh reader controls, launch actions, statistics, and accessible names after a locale change.');
if(!read('assets/js/09-core-depth.js').includes("window.addEventListener('aeon:languagechange',syncPinControl)")||!read('assets/js/09-core-depth.js').includes("button.setAttribute('aria-label',t('Закрепить или открепить текстовую панель'"))errors.push('Core Depth controls must refresh their localized pin state and accessible name.');
if(!read('assets/js/04-audio-engine.js').includes("['en','uk'].includes(window.AEON_LANG)?window.AEON_LANG"))errors.push('Audio Engine must use the active supported locale with a document-language fallback.');
if(!read('assets/js/19-toolbox.js').includes("window.AEON_TRANSLATE(value,'uk')")||!read('assets/js/27-prompt-library.js').includes("window.AEON_TRANSLATE(value,'uk')"))errors.push('Personal tools and prompt library must support Ukrainian output.');
if(!read('assets/js/02-studio-engine.js').includes('window.AEON_BUILD_CONTEXT(topic, key, studio.variation)'))errors.push('Studio generator is not connected to the extended context module.');
if(!read('assets/js/02-studio-engine.js').includes('READY • ${studioWordCount} WORDS • ${q.text.length} CHARACTERS')||!read('assets/js/02-studio-engine.js').includes('CONTEMPLATIVE PHILOSOPHY'))errors.push('English Studio status labels are missing.');
if(!read('assets/js/01-core-engine.js').includes('CONCEPTUAL CONTEXT')||!read('assets/js/01-core-engine.js').includes('LIMITS OF INTERPRETATION'))errors.push('English conceptual context labels are missing.');
const studioLanguageRenderer=read('assets/js/05-core-renderer.js');
if(!studioLanguageRenderer.includes("const tone = toneSelect.value || 'explainer';"))errors.push('The active Studio style must be resolved in the renderer scope before generating localized headings.');
if(!studioLanguageRenderer.includes('const refreshStudioLabels=()=>')||!studioLanguageRenderer.includes('Create explanations, learning materials, reviews, analytical texts, reports, and practical guides')||!studioLanguageRenderer.includes('Створюйте пояснення, навчальні матеріали, огляди'))errors.push('Studio introduction and guidance must provide native Russian, English, and Ukrainian content.');
if(!studioLanguageRenderer.includes('COMPLETE GENERATED MATERIAL')||!studioLanguageRenderer.includes('ПОВНИЙ ЗГЕНЕРОВАНИЙ МАТЕРІАЛ')||!studioLanguageRenderer.includes('Structured material for the selected topic')||!studioLanguageRenderer.includes("if (window.AEON_LANG === 'uk') {")||!studioLanguageRenderer.includes('const fields={')||!studioLanguageRenderer.includes('УНІВЕРСАЛЬНА ТВОРЧА СТУДІЯ')||!studioLanguageRenderer.includes('topic,language);')||!studioLanguageRenderer.includes('ДОДАТКОВИЙ КОНТЕКСТ АБО МАТЕРІАЛИ'))errors.push('Studio content, formats, random topics, and controls must provide native Ukrainian output.');
if(!read('sw.js').includes("BASE_PATH + 'assets/js/25-generation-context.js'"))errors.push('Extended generation context is missing from the offline cache.');
for(const asset of ['26-local-customization.js','27-prompt-library.js'])if(!read('sw.js').includes("BASE_PATH + 'assets/js/"+asset+"'"))errors.push(asset+' is missing from the offline cache.');
for(const page of pages)for(const asset of ['26-local-customization.js','27-prompt-library.js','28-ambient-engine.js','29-research-lab.js','30-storyboard-studio.js'])if(!read(page).includes(asset))errors.push(page+': '+asset+' is not loaded.');
for(const page of [...pages,'index.html'])if(!read(page).includes('12-research-storyboard.css'))errors.push(page+': research and storyboard styles are not loaded.');
for(const page of pages)if(!read(page).includes('id="aeon-prompt-library-runtime"')||read(page).includes('<script id="aeon-prompt-library"'))errors.push(page+': prompt library script and generated panel IDs must remain distinct.');
if(!read('assets/js/27-prompt-library.js').includes("document.querySelector('details#aeon-prompt-library')"))errors.push('Prompt library must detect an existing details panel without matching its own script element.');
if(!css.includes('.aeon-custom-grid')||!css.includes('.aeon-prompt-library-results'))errors.push('Customization and prompt library styles are missing.');
if(!css.includes('.aeon-generation-context'))errors.push('Extended generation context styles are missing.');
if(!read('assets/js/21-language.js').includes('FILE IS PROCESSED LOCALLY'))errors.push('English file-processing notice translation is missing.');
if(!read('assets/js/05-core-renderer.js').includes('INTERNAL ATTRIBUTION')||!read('assets/js/05-core-renderer.js').includes('VISUAL INTERPRETATION •')||!read('assets/js/05-core-renderer.js').includes('READY • ${result.profile.label.toUpperCase()}'))errors.push('English generated Studio output labels are missing.');
const rendererSource=read('assets/js/05-core-renderer.js');
if(!read('assets/css/08-launch-visual-effects.css').includes(':where(a,button,input,select,textarea,[tabindex]):focus-visible')||!read('assets/css/08-launch-visual-effects.css').includes('prefers-reduced-motion: reduce'))errors.push('Global keyboard focus and reduced-motion fallbacks are missing.');
for(const file of ['docs/en/quality/ACCESSIBILITY.md','docs/ru/quality/ACCESSIBILITY.md','docs/uk/quality/ACCESSIBILITY.md','.github/ISSUE_TEMPLATE/accessibility.yml','.github/ISSUE_TEMPLATE/bug_report.yml','.github/ISSUE_TEMPLATE/feature_request.yml','.github/ISSUE_TEMPLATE/documentation.yml','.github/ISSUE_TEMPLATE/localization.yml','.github/ISSUE_TEMPLATE/config.yml'])if(!exists(file)||!read(file).trim())errors.push(file+' is missing or empty.');
const accessibilitySectionRequirements=[
    ['docs/en/quality/ACCESSIBILITY.md',['## Scope and architecture','## Accessibility principles and implementation expectations','## Known limitations','## Verification and release checks','## Reporting an accessibility barrier']],
    ['docs/ru/quality/ACCESSIBILITY.md',['## Область действия и архитектура','## Принципы доступности и требования к реализации','## Известные ограничения','## Проверка и критерии выпуска','## Сообщение о барьере доступности']],
    ['docs/uk/quality/ACCESSIBILITY.md',['## Сфера дії та архітектура','## Принципи доступності та вимоги до реалізації','## Відомі обмеження','## Перевірка та критерії випуску','## Як повідомити про бар’єр доступності']]
];
for(const [file,sections] of accessibilitySectionRequirements)for(const section of sections)if(!read(file).includes(section))errors.push(file+' is missing section: '+section);
for(const [file,markers] of [
    ['.github/ISSUE_TEMPLATE/bug_report.yml',['id: route','id: browser','id: steps','id: expected','id: actual','id: diagnostics']],
    ['.github/ISSUE_TEMPLATE/accessibility.yml',['id: access-method','id: barrier-type','id: expected','id: actual']],
    ['.github/ISSUE_TEMPLATE/feature_request.yml',['id: acceptance','id: language-impact','id: accessibility-impact','id: data-impact']],
    ['.github/ISSUE_TEMPLATE/documentation.yml',['id: document-path','id: document-language','id: expected-content']],
    ['.github/ISSUE_TEMPLATE/localization.yml',['id: source-language','id: current-text','id: expected-text','id: consistency']]
])for(const marker of markers)if(!read(file).includes(marker))errors.push(file+' is missing required field '+marker+'.');
if(!rendererSource.includes("if (window.AEON_LANG === 'uk') {")||!rendererSource.includes('const fields={')||!rendererSource.includes('УНІВЕРСАЛЬНА ТВОРЧА СТУДІЯ'))errors.push('The Ukrainian Studio must use a native category-aware material builder.');
if(!rendererSource.includes("const formatText = (baseText,key,topic,profile)=>formatTextSource(baseText,key,topic,profile);"))errors.push('Studio format output must preserve the selected native language.');
if(!rendererSource.includes("ukrainian ? 'ВНУТРІШНЯ АТРИБУЦІЯ'"))errors.push('The active Studio renderer must use a Ukrainian attribution label.');
if(!rendererSource.includes("const language = english ? 'en' : ukrainian ? 'uk' : 'ru';")||!rendererSource.includes('detail:{topic,language,words:wordCount}'))errors.push('Studio generation events must retain the active Ukrainian, Russian, or English locale.');
if(!rendererSource.includes('window.AEON_UPDATE_STUDIO_WORD_COUNT=updateStudioWordCount;')||!rendererSource.includes('updateStudioWordCount(wordCount,language);')||!read('assets/js/02-studio-engine.js').includes('window.AEON_UPDATE_STUDIO_WORD_COUNT(studioWordCount,language)'))errors.push('Every Studio generation path must create and update the localized word counter.');
if(!rendererSource.includes("ukrainian ? {orbital:'Орбітальна геометрія'"))errors.push('The active Studio renderer must localize procedural-art archetypes into Ukrainian.');
const rendererDeclaration=rendererSource.indexOf('function renderWithFormat()');
const rendererExport=rendererSource.indexOf('window.AEON_GENERATE_STUDIO = renderWithFormat;');
if(rendererDeclaration<0||rendererExport<rendererDeclaration||rendererSource.includes('const renderWithFormat ='))errors.push('Studio renderer must use a hoisted function declaration before it is exposed on window.');
if(!serviceWorker.includes("BASE_PATH + 'assets/js/05-core-renderer.js?v=20270101-writing-modes-v9'")||!serviceWorker.includes("BASE_PATH + 'assets/js/21-language.js?v=20270102-axis-semantic-v5'"))errors.push('Offline cache must precache the versioned Studio renderer and Ukrainian language runtime.');
if(!read('en/index.html').includes('AEON CORE is a local-first creative workspace'))errors.push('English page metadata is incomplete.');
if(!read('en/index.html').includes('aeon-language-visibility-gate')||!read('uk/index.html').includes('aeon-language-visibility-gate')||!read('ru/index.html').includes('aeon-language-visibility-gate')||!css.includes('html.aeon-language-pending body{visibility:hidden!important}'))errors.push('All language routes must wait for the first core render before revealing the page.');
if(!language.includes('const revealPage = () => {')||!language.includes('core.childElementCount > 0')||!language.includes("root.classList.remove('aeon-language-pending')"))errors.push('Localized language rendering gates must be released after the first translated core render.');
if(!read('assets/js/01-core-engine.js').includes("aeon:core-rendered")||!read('assets/js/26-local-customization.js').includes("addEventListener('aeon:core-rendered',apply)"))errors.push('Saved appearance settings must be restored after core rendering.');
if(!read('assets/js/26-local-customization.js').includes('aeonCoreActiveWorkspaceTab_v1')||!read('assets/js/26-local-customization.js').includes('aeon_reader_preferences'))errors.push('Portable profile transfer coverage is incomplete.');
if(!read('assets/js/27-prompt-library.js').includes("const text=english()?item[3]:window.AEON_LANG==='uk'?item[5]:item[4];"))errors.push('Prompt library must search native Ukrainian topic prompts.');
const legacyVersion='v7'+'.0';
for(const page of pages)if(read(page).includes('AEON CORE • '+legacyVersion)||read(page).includes('CORE_SYS • '+legacyVersion))errors.push(page+': legacy site version label remains.');
for(const page of pages)if(read(page).includes('aeon-language-switcher-v3'))errors.push(page+': old versioned language script id remains.');
if(read('assets/js/21-language.js').includes('aeon-v3-mark')||read('assets/js/21-language.js').includes('aeon-language-switcher-v3'))errors.push('Legacy visible version badge or versioned language-switcher ID remains.');
if(css.includes('.aeon-v3-mark')||css.includes('aeon-language-switcher-v3'))errors.push('Legacy visible version styling remains.');
if(!read('assets/js/11-interface-plus.js').includes("window.AEON_LANG === 'en' ? 'en-US' : window.AEON_LANG === 'uk' ? 'uk-UA' : 'ru-RU'"))errors.push('Speech synthesis language does not follow the selected language.');
if(!read('assets/js/11-interface-plus.js').includes('const t=(ru,en,uk)=>')||!read('assets/js/14-studio-presets.js').includes('const t=(ru,en,uk)=>')||!read('assets/js/04-audio-engine.js').includes('const updateAudioLanguage=()=>'))errors.push('Reader, studio preset, and audio translation helpers must be defined in their own modules.');
if(!read('assets/js/14-studio-presets.js').includes('Create explanations, learning materials, reviews, analytical texts, reports, and practical guides')||!read('assets/js/14-studio-presets.js').includes('Створюйте пояснення, навчальні матеріали, огляди'))errors.push('Studio presets must not overwrite the refreshed multilingual Studio introduction.');
for(const file of ['README.ru.md','SECURITY.ru.md','LICENSE','LICENSE.ru.md','docs/en/README.md','docs/ru/README.md','docs/uk/README.md','docs/en/legal/SECURITY.md','docs/ru/legal/SECURITY.md','docs/uk/legal/SECURITY.md'])if(!exists(file))errors.push(file+' is missing.');
for(const file of ['.github/workflows/static.yml','.github/workflows/quality.yml'])if(!read(file).includes('paths:'))errors.push(file+': path filters are missing.');
if(!read('.github/workflows/static.yml').includes('upload-pages-artifact@v5.0.1'))errors.push('Pages artifact upload action is missing.');
if(!read('.github/workflows/static.yml').includes('deploy-pages@v5.0.1'))errors.push('Pages deployment action is missing.');


const writingRenderer=read('assets/js/05-core-renderer.js');
const studioEngine=read('assets/js/02-studio-engine.js');
const zenCore=read('assets/js/01-core-engine.js');
for(const marker of ["toneModules","architectureModules","generationMemoryKey","makeDistinctMaterial","['deep','treatise'].includes(length)","STYLE LENS","СМЫСЛОВОЙ РАКУРС","18. Limits and research agenda","18. Ограничения и план исследования"])if(!writingRenderer.includes(marker))errors.push('Expanded writing engine is missing: '+marker+'.');
if(!studioEngine.includes('advanceStudioVariation')||!studioEngine.includes('aeon_core_studio_variation_counter_v1'))errors.push('Studio must use a persistent unique variation seed.');
if(!zenCore.includes('aeon-zen-reader')||!zenCore.includes("article.id='aeon-zen-reader-content'")||!zenCore.includes('aeon:studio-generated')||!zenCore.includes('zenReturnFocus')||!zenCore.includes('containZenReaderFocus'))errors.push('Zen reader content, Studio refresh, keyboard focus restoration, or focus containment is missing.');
if(!css.includes('.aeon-zen-reader-content')||!css.includes('.zen-mode .aeon-zen-reader')||!css.includes('body.zen-mode{overflow:hidden')||!css.includes('overscroll-behavior:contain'))errors.push('Zen reading workspace styles and background scroll containment are missing.');
if(!serviceWorker.includes('aeon-core-shell-v56'))errors.push('Service worker cache version was not updated for the Zen reader, writing controls, and Ukrainian locale.');
for(const page of pages){
    const source=read(page);
    for(const marker of ['id="studio-architecture"','id="studio-variation-level"','id="studio-variation-level-value"','id="zen-toggle"','value="deep"','value="treatise"'])if(!source.includes(marker))errors.push(page+': missing '+marker+'.');
}
if(!read('README.md').includes('complete-treatise')||!read('docs/ru/README.md').includes('полный объём')||!read('docs/uk/README.md').includes('повний обсяг'))errors.push('Multilingual documentation is missing the advanced writing modes.');
if(!read('README.md').includes('Zen focus mode now includes a dedicated reader')||!read('docs/ru/README.md').includes('отдельную читалку')||!read('docs/uk/README.md').includes('окрему читалку'))errors.push('Multilingual documentation is missing the complete Zen reader features.');

if(errors.length){
    for(const error of errors)console.error('FAIL '+error);
    process.exitCode=1;
}else{
    console.log('Quality checks passed.');
    console.log('External JavaScript files: '+jsFiles.length);
    console.log('Syntax-checked inline scripts: '+checkedScripts);
    console.log('HTML IDs: '+checkedIds);
    console.log('Local references: '+checkedReferences);
}
