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
const resolveMarkdownTarget=(source,target)=>{
    let value=target.trim();
    if(value.startsWith('<')&&value.endsWith('>'))value=value.slice(1,-1);
    if(!value||/^(?:https?:|mailto:|tel:|data:|javascript:)/i.test(value)||value.startsWith('#'))return null;
    try{value=decodeURIComponent(value);}catch{return {error:'contains invalid percent encoding'};}
    value=value.split('#')[0].split('?')[0];
    if(!value)return null;
    const resolved=path.resolve(root,path.dirname(path.join(root,source)),value);
    if(resolved!==root&&!resolved.startsWith(root+path.sep))return {error:'resolves outside the repository'};
    if(!exists(resolved))return {error:'target does not exist'};
    if(fs.statSync(resolved).isDirectory()){
        const index=path.join(resolved,'README.md');
        if(!exists(index))return {error:'directory has no README.md'};
        return {path:index};
    }
    return {path:resolved};
};
walk(root);
for(const file of markdownFiles){
    const source=fs.readFileSync(path.join(root,file),'utf8');
    for(const match of source.matchAll(/!?\[[^\]]*\]\(([^)]+)\)/g)){
        const raw=match[1].trim();
        const target=raw.replace(/^<([^>]*)>(?:\s+.*)?$/,'$1').split(/\s+["']/)[0];
        if(!target||/^(?:https?:|mailto:|tel:|data:|javascript:)/i.test(target)||target.startsWith('#'))continue;
        const resolved=resolveMarkdownTarget(file,target);
        checkedLinks++;
        if(!resolved)continue;
        if(resolved.error)errors.push(file+': '+target+' '+resolved.error+'.');
    }
}
const languageFiles=[
    ['en','ru','uk','community/CODE_OF_CONDUCT.md'],
    ['en','ru','uk','community/CONTRIBUTING.md'],
    ['en','ru','uk','community/SUPPORT.md'],
    ['en','ru','uk','legal/COPYRIGHT.md'],
    ['en','ru','uk','legal/LEGAL_NOTICE.md'],
    ['en','ru','uk','legal/PRIVACY.md'],
    ['en','ru','uk','legal/SECURITY.md'],
    ['en','ru','uk','legal/TERMS_OF_USE.md'],
    ['en','ru','uk','legal/UA_COMPLIANCE_CHECKLIST.md'],
    ['en','ru','uk','marketing/DISTRIBUTION_CHECKLIST.md'],
    ['en','ru','uk','marketing/PROMOTION_KIT.md'],
    ['en','ru','uk','operations/HOSTING_AND_DEPLOYMENT.md'],
    ['en','ru','uk','operations/RELEASE_RUNBOOK.md'],
    ['en','ru','uk','product/PRODUCT_BRIEF.md'],
    ['en','ru','uk','quality/QUALITY_ASSURANCE.md'],
    ['en','ru','uk','quality/ACCESSIBILITY.md']
];
for(const [english,russian,ukrainian,relative] of languageFiles){
    const targets=[
        ['en','[Українська](../../uk/'+relative+')'],
        ['en','[Русский](../../ru/'+relative+')'],
        ['ru','[Українська](../../uk/'+relative+')'],
        ['ru','[English](../../en/'+relative+')'],
        ['uk','[Русский](../../ru/'+relative+')'],
        ['uk','[English](../../en/'+relative+')']
    ];
    for(const [locale,expected] of targets){
        const file='docs/'+locale+'/'+relative;
        if(!exists(path.join(root,file))){errors.push(file+': canonical document is missing.');continue;}
        const value=fs.readFileSync(path.join(root,file),'utf8');
        if(!value.split(/\r?\n/).slice(0,8).some(line=>line.includes(expected)))errors.push(file+': language switcher is missing or points outside its canonical locale folder: '+expected+'.');
    }
}
for(const locale of ['en','ru','uk']){
    const file='docs/'+locale+'/README.md';
    const content=exists(path.join(root,file))?fs.readFileSync(path.join(root,file),'utf8'):'';
    const expected=locale==='en'
        ? ['[Українська](../uk/README.md)','[Русский](../ru/README.md)']
        : locale==='ru'
            ? ['[Українська](../uk/README.md)','[English](../en/README.md)']
            : ['[Русский](../ru/README.md)','[English](../en/README.md)'];
    for(const marker of expected)if(!content.split(/\r?\n/).slice(0,8).some(line=>line.includes(marker)))errors.push(file+': missing cross-language index link '+marker+'.');
}
if(errors.length){
    for(const error of errors)console.error('ERROR: '+error);
    process.exitCode=1;
}else{
    console.log('Documentation link check passed: '+markdownFiles.length+' Markdown files and '+checkedLinks+' local links checked; all three language switchers point to canonical documents.');
}
