import fs from 'node:fs';
import path from 'node:path';

const root=process.cwd();
const errors=[];
const pages=[['uk/index.html','uk'],['ru/index.html','ru'],['en/index.html','en']];
const read=file=>fs.readFileSync(path.join(root,file),'utf8');
const exists=file=>fs.existsSync(path.join(root,file));
const attributes=source=>{
    const result=Object.create(null);
    for(const match of source.matchAll(/([a-zA-Z_:][-a-zA-Z0-9_:.]*)\s*(?:=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g))result[match[1].toLowerCase()]=match[2]??match[3]??match[4]??true;
    return result;
};
const plainText=value=>value.replace(/<[^>]*>/g,' ').replace(/&nbsp;|&#160;|&#x0*a0;/gi,' ').replace(/\s+/g,' ').trim();
const entitySafetySample=plainText('&amp;lt; &nbsp; <strong>AEON</strong>');
if(entitySafetySample!=='&amp;lt; AEON')errors.push('HTML text normalization must not recursively decode nested entities.');
const hasLabel=(html,id)=>{
    for(const match of html.matchAll(/<label\b([^>]*)>([\s\S]*?)<\/label\s*>/gi)){
        const labelAttrs=attributes(match[1]);
        if(labelAttrs.for===id)return true;
        for(const control of match[2].matchAll(/<(input|select|textarea)\b([^>]*)>/gi))if(attributes(control[2]).id===id)return true;
    }
    return false;
};
for(const [file,locale] of pages){
    const html=read(file);
    const languageMatch=html.match(/<html\b[^>]*\blang=(?:"([^"]*)"|'([^']*)')/i);
    if((languageMatch?.[1]??languageMatch?.[2])!==locale)errors.push(file+': document language is missing or incorrect.');
    if(!html.includes('class="skip-link" href="#core-render"')||!/<main\b[^>]*id="core-render"/i.test(html))errors.push(file+': a working skip link and main landmark are required.');
    if(!/<nav\b[^>]*aria-label=/i.test(html))errors.push(file+': primary navigation needs an accessible name.');
    if(!/<header\b/i.test(html)||!/<footer\b/i.test(html))errors.push(file+': header and footer landmarks are required.');
    if(!/<h1\b/i.test(html))errors.push(file+': a page-level h1 heading is required.');
    for(const match of html.matchAll(/<(input|select|textarea)\b([^>]*)>/gi)){
        const tag=match[1].toLowerCase(),attrs=attributes(match[2]);
        if(tag==='input'&&String(attrs.type||'').toLowerCase()==='hidden')continue;
        if(attrs.hidden!==undefined||attrs['aria-hidden']==='true')continue;
        const nestedLabel=html.lastIndexOf('<label',match.index)>html.lastIndexOf('</label',match.index)&&html.indexOf('</label',match.index)>=0;
        const associated=attrs.id?hasLabel(html,String(attrs.id)):nestedLabel;
        if(!associated&&!attrs['aria-label']&&!attrs['aria-labelledby']&&!attrs.title)errors.push(file+': '+tag+(attrs.id?'#'+attrs.id:' control')+' has no associated label or accessible name.');
    }
    for(const match of html.matchAll(/<button\b([^>]*)>([\s\S]*?)<\/button\s*>/gi)){
        const attrs=attributes(match[1]),text=plainText(match[2]);
        if(attrs.hidden!==undefined||attrs['aria-hidden']==='true')continue;
        if(!text&&!attrs['aria-label']&&!attrs['aria-labelledby']&&!attrs.title)errors.push(file+': button has no accessible name: '+match[0].slice(0,180));
    }
    for(const match of html.matchAll(/<img\b([^>]*)>/gi)){
        const attrs=attributes(match[1]);
        if(attrs.alt===undefined&&attrs['aria-hidden']!=='true')errors.push(file+': image is missing alt text or an explicit decorative designation.');
    }
    for(const match of html.matchAll(/<canvas\b([^>]*)>/gi)){
        const attrs=attributes(match[1]);
        if(!attrs['aria-label']&&!attrs['aria-labelledby']&&attrs['aria-hidden']!=='true')errors.push(file+': canvas needs a text alternative or aria-hidden=true.');
    }
    for(const match of html.matchAll(/\btabindex\s*=\s*["']?([+-]?\d+)/gi))if(Number(match[1])>0)errors.push(file+': positive tabindex values create an unstable keyboard order.');
    if(!html.includes('id="aeon-toolbox-dialog"')||!html.includes('aria-labelledby="aeon-toolbox-title"'))errors.push(file+': toolbox dialog must have a programmatic accessible name.');
}
const visualCss=read('assets/css/08-launch-visual-effects.css');
if(!visualCss.includes(':focus-visible'))errors.push('Visible keyboard focus styles are required.');
if(!visualCss.includes('prefers-reduced-motion: reduce'))errors.push('Reduced-motion CSS support is required.');
if(!visualCss.includes('a11y-focus-visible'))errors.push('Global focus-visible coverage for native form controls is missing.');
for(const file of ['docs/en/quality/ACCESSIBILITY.md','docs/ru/quality/ACCESSIBILITY.md','docs/uk/quality/ACCESSIBILITY.md','.github/ISSUE_TEMPLATE/accessibility.yml'])if(!exists(file)||!read(file).trim())errors.push(file+' is missing or empty.');
if(errors.length){
    for(const error of errors)console.error('ERROR: '+error);
    process.exitCode=1;
}else{
    console.log('Accessibility source checks passed for Ukrainian, Russian, and English routes.');
}
