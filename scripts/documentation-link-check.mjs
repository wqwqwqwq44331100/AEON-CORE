import fs from 'node:fs';
import path from 'node:path';

const root=process.cwd();
const errors=[];
const markdownFiles=[];
let checkedLinks=0;
const exists=file=>fs.existsSync(file);
const walk=directory=>{
    for(const entry of fs.readdirSync(directory,{withFileTypes:true})){
        if(entry.name==='.git'||entry.name==='node_modules')continue;
        const target=path.join(directory,entry.name);
        if(entry.isDirectory())walk(target);
        else if(entry.isFile()&&entry.name.toLowerCase().endsWith('.md'))markdownFiles.push(path.relative(root,target).split(path.sep).join('/'));
    }
};
const stripCode=source=>source
    .replace(/^ {0,3}(\x60{3,}|~{3,})[^\n]*\n[\s\S]*?^ {0,3}\1[ \t]*$/gm,'')
    .replace(/\x60+[^\n]*?\x60+/g,' ');
const resolveMarkdownTarget=(source,target)=>{
    let value=target.trim();
    if(!value||value.startsWith('#')||value.startsWith('//')||/^(?:https?:|mailto:|tel:|data:|javascript:)/i.test(value))return null;
    value=value.split('#')[0].split('?')[0];
    if(!value)return null;
    try{value=decodeURIComponent(value);}catch{return {error:'contains invalid percent encoding'};}
    const resolved=path.resolve(root,path.dirname(path.join(root,source)),value);
    if(resolved!==root&&!resolved.startsWith(root+path.sep))return {error:'resolves outside the repository'};
    if(!exists(resolved))return {error:'target does not exist'};
    return {path:resolved};
};
walk(root);
for(const file of markdownFiles){
    const source=stripCode(fs.readFileSync(path.join(root,file),'utf8'));
    for(const match of source.matchAll(/!?\[[^\]]*\]\(\s*(<[^>]+>|[^)\s]+)(?:\s+["'][^)]*["'])?\s*\)/g)){
        let target=match[1].trim();
        if(target.startsWith('<')&&target.endsWith('>'))target=target.slice(1,-1);
        if(!target||target.startsWith('#')||target.startsWith('//')||/^(?:https?:|mailto:|tel:|data:|javascript:)/i.test(target))continue;
        checkedLinks++;
        const resolved=resolveMarkdownTarget(file,target);
        if(resolved?.error)errors.push(file+': '+target+' '+resolved.error+'.');
    }
}
const languageFiles=[
    'community/CODE_OF_CONDUCT.md','community/CONTRIBUTING.md','community/SUPPORT.md',
    'legal/COPYRIGHT.md','legal/LEGAL_NOTICE.md','legal/PRIVACY.md','legal/SECURITY.md','legal/TERMS_OF_USE.md','legal/UA_COMPLIANCE_CHECKLIST.md',
    'marketing/DISTRIBUTION_CHECKLIST.md','marketing/PROMOTION_KIT.md',
    'operations/HOSTING_AND_DEPLOYMENT.md','operations/RELEASE_RUNBOOK.md','product/PRODUCT_BRIEF.md',
    'quality/QUALITY_ASSURANCE.md','quality/ACCESSIBILITY.md'
];
for(const relative of languageFiles){
    const expectedByLocale={
        en:['[Українська](../../uk/'+relative+')','[Русский](../../ru/'+relative+')'],
        ru:['[Українська](../../uk/'+relative+')','[English](../../en/'+relative+')'],
        uk:['[Русский](../../ru/'+relative+')','[English](../../en/'+relative+')']
    };
    for(const [locale,expected] of Object.entries(expectedByLocale)){
        const file='docs/'+locale+'/'+relative;
        if(!exists(path.join(root,file))){errors.push(file+': canonical document is missing.');continue;}
        const firstLines=fs.readFileSync(path.join(root,file),'utf8').split(/\r?\n/).slice(0,8).join('\n');
        for(const marker of expected)if(!firstLines.includes(marker))errors.push(file+': language switcher is missing or points outside its canonical locale folder: '+marker+'.');
    }
}
for(const locale of ['en','ru','uk']){
    const file='docs/'+locale+'/README.md';
    const content=exists(path.join(root,file))?fs.readFileSync(path.join(root,file),'utf8'):'';
    const expected=locale==='en'?['[Українська](../uk/README.md)','[Русский](../ru/README.md)']:locale==='ru'?['[Українська](../uk/README.md)','[English](../en/README.md)']:['[Русский](../ru/README.md)','[English](../en/README.md)'];
    for(const marker of expected)if(!content.split(/\r?\n/).slice(0,8).some(line=>line.includes(marker)))errors.push(file+': missing cross-language index link '+marker+'.');
}
for(const file of ['CODE_OF_CONDUCT.md','CODE_OF_CONDUCT.ru.md','CODE_OF_CONDUCT.uk.md']){
    const content=fs.readFileSync(path.join(root,file),'utf8');
    for(const target of ['docs/ru/community/CODE_OF_CONDUCT.md','docs/en/community/CODE_OF_CONDUCT.md','docs/uk/community/CODE_OF_CONDUCT.md']){
        if(!content.includes(target))errors.push(file+': missing Code of Conduct destination '+target+'.');
    }
}
if(errors.length){for(const error of errors)console.error('ERROR: '+error);process.exitCode=1;}
else console.log('Documentation link check passed: '+markdownFiles.length+' Markdown files and '+checkedLinks+' local links checked; all three language switchers point to canonical documents.');
