import fs from 'node:fs';
import path from 'node:path';

const root=process.cwd();
const errors=[];
const read=file=>fs.readFileSync(path.join(root,file),'utf8');
const exists=file=>fs.existsSync(path.join(root,file));
const locales=[
    {code:'en',route:'en/index.html'},
    {code:'ru',route:'ru/index.html'},
    {code:'uk',route:'uk/index.html'}
];
const canonicalDocuments=[
    'README.md',
    'community/CODE_OF_CONDUCT.md',
    'community/CONTRIBUTING.md',
    'community/SUPPORT.md',
    'legal/COPYRIGHT.md',
    'legal/LEGAL_NOTICE.md',
    'legal/LICENSE.md',
    'legal/PRIVACY.md',
    'legal/README.md',
    'legal/ASSET-RIGHTS.md',
    'legal/SECURITY.md',
    'legal/TERMS_OF_USE.md',
    'legal/UA_COMPLIANCE_CHECKLIST.md',
    'marketing/DISTRIBUTION_CHECKLIST.md',
    'marketing/PROMOTION_KIT.md',
    'operations/HOSTING_AND_DEPLOYMENT.md',
    'operations/RELEASE_RUNBOOK.md',
    'product/PRODUCT_BRIEF.md',
    'quality/ACCESSIBILITY.md',
    'quality/QUALITY_ASSURANCE.md'
];
for(const locale of locales){
    if(!exists(locale.route)){
        errors.push(locale.route+' is missing.');
        continue;
    }
    const html=read(locale.route);
    const languageMatch=html.match(/<html\b[^>]*\blang\s*=\s*["']([^"']+)["']/i);
    if(languageMatch?.[1]!==locale.code)errors.push(locale.route+': incorrect document language.');
    if(!html.includes('21-language.js'))errors.push(locale.route+': localized runtime is not included.');
    for(const file of canonicalDocuments){
        const target='docs/'+locale.code+'/'+file;
        if(!exists(target))errors.push(target+' is missing.');
        else if(!read(target).trim())errors.push(target+' is empty.');
    }
}
const words=value=>(value.match(/[\p{L}\p{N}]+/gu)||[]).length;
const englishReadme=read('docs/en/README.md');
const russianReadme=read('docs/ru/README.md');
const ukrainianReadme=read('docs/uk/README.md');
const englishWords=words(englishReadme);
const russianWords=words(russianReadme);
const ukrainianWords=words(ukrainianReadme);
if(russianWords<englishWords*0.72)errors.push('Russian project handbook is substantially shorter than the English source: '+russianWords+'/'+englishWords+' words.');
if(ukrainianWords<englishWords*0.72)errors.push('Ukrainian project handbook is substantially shorter than the English source: '+ukrainianWords+'/'+englishWords+' words.');
const knowledgeGraph=read('assets/js/31-knowledge-graph.js');
for(const marker of ["tab:'KNOWLEDGE MAP'","tab:'КАРТА ЗНАНИЙ'","tab:'МАПА ЗНАНЬ'","schema:'AEON_CORE_KNOWLEDGE_GRAPH'","data-tool-tab"])if(!knowledgeGraph.includes(marker))errors.push('Knowledge map feature is incomplete: '+marker+'.');
for(const locale of ['ru','en','uk']){
    const assetRights=read('docs/'+locale+'/legal/ASSET-RIGHTS.md');
    if(!assetRights.includes('icon.svg')||!assetRights.includes('AEON_CORE_Asset_Rights_Register_2027-01-01.png')||!assetRights.includes('AEON-Axis-Regular.woff2')||!assetRights.includes('AEON_CORE_Font_Rights_Register_2027-01-02.html'))errors.push('Asset and typeface rights register is incomplete for '+locale+'.');
}
const browserSmoke=read('scripts/browser-smoke.mjs');
if(!browserSmoke.includes('const untranslatedEnglish=')||!browserSmoke.includes('const untranslatedRussian=')||!browserSmoke.includes('const untranslatedUkrainian='))errors.push('Chromium smoke tests must audit visible text and accessible attributes in all three languages.');
const renderer=read('assets/js/05-core-renderer.js');
const coreEngine=read('assets/js/01-core-engine.js');
const studioEngine=read('assets/js/02-studio-engine.js');
if(!coreEngine.includes('window.AEON_CORE_TEXT = aeonCoreText;')||!coreEngine.includes("if (aeonCoreLanguage() === 'uk')"))errors.push('Core must provide native English and Ukrainian text helpers and a Ukrainian context builder.');
if(!studioEngine.includes('const applyLegalLocalization=')||!studioEngine.includes('window.addEventListener(\'aeon:languagechange\',applyLegalLocalization)')||!studioEngine.includes('Privacy notice')||!studioEngine.includes('Повідомлення про конфіденційність'))errors.push('Legal and security panels must have native English and Ukrainian text and refresh when the language changes.');
if(!renderer.includes('window.AEON_CLASSIFY_STUDIO_TOPIC=categoryFor')||!renderer.includes('source.?code')||!renderer.includes('біорізноманіт'))errors.push('Studio topic classification must support native English, Russian, and Ukrainian subject terms.');
if(!renderer.includes('const updateStudioWordCount =')||!renderer.includes('window.AEON_UPDATE_STUDIO_WORD_COUNT=updateStudioWordCount;'))errors.push('Studio word counter is not exposed to every generation path.');
if(!renderer.includes("if (window.AEON_LANG === 'uk') {")||!renderer.includes('const fields={')||!renderer.includes('УНІВЕРСАЛЬНА ТВОРЧА СТУДІЯ')||!renderer.includes('const styleOpenings={')||!renderer.includes('ЗІТКНЕННЯ ПОЗИЦІЙ ТА УМОВИ СИНТЕЗУ'))errors.push('The Ukrainian Studio lacks its native category-aware material and style builders.');
for(const marker of [
    "english ? 'INTERNAL ATTRIBUTION' : ukrainian ? 'ВНУТРІШНЯ АТРИБУЦІЯ' : 'ВНУТРЕННЯЯ МАРКИРОВКА'",
    "detail:{topic,language,words:wordCount}",
    "VISUAL INTERPRETATION",
    "ВІЗУАЛЬНА ІНТЕРПРЕТАЦІЯ",
    "ВИЗУАЛЬНАЯ ИНТЕРПРЕТАЦИЯ",
    "counter.id='studio-word-count';"
])if(!renderer.includes(marker))errors.push('Active Studio localization is missing: '+marker+'.');
const runtime=read('assets/js/21-language.js');
if(!runtime.includes('window.AEON_TRANSLATE = phrase;')||!runtime.includes('const ukrainianDictionary = new Map(')||!runtime.includes('const ukrainianFragments = [')||!runtime.includes("select.id = 'aeon-language-switcher';")||!runtime.includes('<option value="uk">')||!runtime.includes('<option value="ru">')||!runtime.includes('<option value="en">'))errors.push('Three-language runtime dictionaries or language selector options are incomplete.');
const researchLab=read('assets/js/29-research-lab.js');
for(const marker of ['Дослідницьке запитання','МАПА ОГЛЯДУ ЛІТЕРАТУРИ','generatedMode',"window.addEventListener('aeon:languagechange'"])if(!researchLab.includes(marker))errors.push('Research Lab native localization is missing: '+marker+'.');
if(researchLab.includes('window.AEON_TRANSLATE(output.value'))errors.push('Research Lab must generate Ukrainian text natively instead of post-translating Russian output.');
if(!researchLab.includes('Збирання даних')||!researchLab.includes('Центральне запитання огляду')||!researchLab.includes('Обмежте роботу одним явищем'))errors.push('Research Lab Ukrainian matrix and literature review content is incomplete.');
const storyboard=read('assets/js/30-storyboard-studio.js');
if(!storyboard.includes('const beats={')||!storyboard.includes('uk:[')||!storyboard.includes('const formatIntro={')||!storyboard.includes('Мета: послідовно пояснити складну тему')||!storyboard.includes('Мета: провести глядача')||!storyboard.includes('Мета: створити емоційний ритм')||!storyboard.includes('Мета: поділити матеріал')||!storyboard.includes('generatedVariation')||!storyboard.includes("window.addEventListener('aeon:languagechange',()=>{"))errors.push('Storyboard must provide native trilingual scene beats and safe language-change regeneration.');
if(!read('assets/js/04-audio-engine.js').includes('Створити наступну музичну композицію')||!coreEngine.includes('const coreToastTranslations = new Map(')||!coreEngine.includes('const localizeCoreToast = value =>'))errors.push('Audio controls or the Core toast localization layer are incomplete.');
const readingTools=read('assets/js/07-reading-tools.js');
if(!readingTools.includes('const updateReaderLanguage=')||!readingTools.includes("window.addEventListener('aeon:languagechange',updateReaderLanguage)")||!readingTools.includes('ПРОСТІР ЧИТАННЯ')||!readingTools.includes('КОПІЮВАТИ'))errors.push('Reading tools must refresh native localized controls, statistics, and labels when the language changes.');
if(!read('assets/js/09-core-depth.js').includes("window.addEventListener('aeon:languagechange',syncPinControl)"))errors.push('Core Depth pin controls must update their labels when the language changes.');

const trilingualDocumentation=['AGENTS.md','docs/ru/README.md','docs/ru/marketing/PROMOTION_KIT.md','docs/en/marketing/PROMOTION_KIT.md','docs/uk/marketing/PROMOTION_KIT.md'];
for(const file of trilingualDocumentation){
    const content=read(file);
    if(/\bbilingual\b|двуязыч[а-яё]*/iu.test(content))errors.push(file+' still describes the product or interface as bilingual.');
}
const promptLibrary=read('assets/js/27-prompt-library.js');
const promptEntries=promptLibrary.match(/^\s*\['[^']+','[^']+','[^']+','[^']+','[^']+'\],?$/gm)||[];
const ukrainianPromptBlock=promptLibrary.match(/const ukrainianPrompts\s*=\s*\[([\s\S]*?)\];/);
const ukrainianPromptEntries=ukrainianPromptBlock?.[1].match(/"(?:\\.|[^"\\])*"/g)||[];
if(promptEntries.length!==40||ukrainianPromptEntries.length!==40)errors.push('The idea library must contain exactly 40 complete Ukrainian, Russian, and English prompts.');
const conductMaster=read('docs/ru/community/CODE_OF_CONDUCT.md');
if(!conductMaster.includes('основная версия Кодекса поведения'))errors.push('The Russian Code of Conduct must be identified as the canonical source.');
for(const locale of ['en','uk']){
    const translation=read('docs/'+locale+'/community/CODE_OF_CONDUCT.md');
    if(!translation.includes('../../ru/community/CODE_OF_CONDUCT.md'))errors.push('The '+locale+' Code of Conduct translation must link to the canonical Russian source.');
}
for(const file of ['CODE_OF_CONDUCT.md','CODE_OF_CONDUCT.ru.md','CODE_OF_CONDUCT.uk.md']){
    const entry=read(file);
    if(!entry.includes('docs/ru/community/CODE_OF_CONDUCT.md')||!entry.includes('docs/en/community/CODE_OF_CONDUCT.md')||!entry.includes('docs/uk/community/CODE_OF_CONDUCT.md'))errors.push(file+' must route to the canonical Code of Conduct and both translations.');
}
if(errors.length){
    for(const error of errors)console.error('ERROR: '+error);
    process.exitCode=1;
}else{
    console.log('Localization checks passed for Ukrainian, Russian, and English routes, active generation, tool outputs, and '+canonicalDocuments.length+' canonical documents per locale.');
    console.log('Project handbook word counts — English: '+englishWords+', Russian: '+russianWords+', Ukrainian: '+ukrainianWords+'.');
}