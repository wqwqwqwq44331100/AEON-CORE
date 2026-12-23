import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const errors = [];
const read = file => fs.readFileSync(path.join(root,file),'utf8');
const html = read('index.html');
const scripts = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi)];
let checkedScripts = 0;

for (let index = 0; index < scripts.length; index++) {
    const attributes = scripts[index][1];
    const source = scripts[index][2];
    if (/type=["']application\/(?:ld\+)?json/i.test(attributes)) continue;
    try {
        new Function(source);
        checkedScripts++;
    } catch (error) {
        errors.push('Inline script ' + index + ': ' + error.message);
    }
}

try {
    JSON.parse(read('manifest.webmanifest'));
} catch (error) {
    errors.push('manifest.webmanifest: ' + error.message);
}

try {
    new Function(read('sw.js'));
} catch (error) {
    errors.push('sw.js: ' + error.message);
}

const ids = [...html.matchAll(/\bid=["']([^"']+)["']/g)].map(match => match[1]).filter(id => !id.includes(String.fromCharCode(36)));
const duplicateIds = [...new Set(ids.filter((id,index) => ids.indexOf(id) !== index))];
if (duplicateIds.length) errors.push('Duplicate HTML IDs: ' + duplicateIds.join(', '));

const localReferences = [...html.matchAll(/\b(?:src|href)=["']([^"']+)["']/gi)]
    .map(match => match[1])
    .filter(value => value && !/^(?:[a-z][a-z0-9+.-]*:|\/\/|#)/i.test(value));

for (const reference of new Set(localReferences)) {
    const clean = decodeURIComponent(reference.split(/[?#]/,1)[0]);
    const target = path.resolve(root,clean);
    if (!target.startsWith(root + path.sep) && target !== root) {
        errors.push('Local reference escapes repository: ' + reference);
    } else if (!fs.existsSync(target)) {
        errors.push('Missing local reference: ' + reference);
    }
}

const languageStart = html.indexOf('<script id="aeon-language-switcher-v3">');
const languageEnd = languageStart >= 0 ? html.indexOf('</script>',languageStart) : -1;
if (languageStart < 0 || languageEnd < 0) {
    errors.push('Language switcher script is missing.');
} else {
    const language = html.slice(languageStart,languageEnd);
    const attributeIndex = language.indexOf("for (const name of ['placeholder'");
    const inputIndex = language.indexOf("if (element.matches('textarea,input')) return;");
    if (attributeIndex < 0 || inputIndex < attributeIndex) errors.push('Input attributes must be translated before input elements are skipped.');
    if (!language.includes('aria-description') || !language.includes('data-topic')) errors.push('Extended language attribute coverage is missing.');
    if (!language.includes('pairs.push(')) errors.push('Additional language dictionary entries are missing.');
    if (!language.includes("language === 'en' ? 'en_US' : 'ru_RU'")) errors.push('Language metadata switching is missing.');
}

if (!html.includes('navigator.serviceWorker.register')) errors.push('Service worker registration was not found.');
const toolboxStart = html.indexOf('<script id="aeon-toolbox-functions">');
const toolboxEnd = toolboxStart >= 0 ? html.indexOf('</script>',toolboxStart) : -1;
const toolbox = toolboxStart >= 0 && toolboxEnd > toolboxStart ? html.slice(toolboxStart,toolboxEnd) : '';
const readNotesDeclaration = toolbox.indexOf('const readNotes =');
const notesInitialization = toolbox.indexOf('let notes = readNotes();');
if (readNotesDeclaration < 0 || notesInitialization < 0 || readNotesDeclaration > notesInitialization) {
    errors.push('Toolbox notes must be initialized after readNotes is declared.');
}

const workbenchMarkup = html.indexOf('id="aeon-core-workbench"');
const workbenchScript = html.indexOf('<script id="aeon-core-workbench-tools">');
if (workbenchMarkup < 0 || workbenchScript < 0 || workbenchMarkup > workbenchScript) {
    errors.push('Core workbench markup must exist before its controller script.');
}

const tabControllerStart = html.indexOf('<script id="aeon-workspace-tab-controller">');
const tabControllerEnd = tabControllerStart >= 0 ? html.indexOf('</script>',tabControllerStart) : -1;
const tabController = tabControllerStart >= 0 && tabControllerEnd > tabControllerStart ? html.slice(tabControllerStart,tabControllerEnd) : '';
if (!tabController.includes("panel.tagName !== 'MAIN'")) errors.push('The main landmark must not be assigned the tabpanel role.');

if (html.includes('<a onclick="openModal(')) errors.push('Modal actions in the footer must use buttons, not anchors without destinations.');

if (!html.includes('rel="manifest"')) errors.push('Web app manifest link was not found.');
if (!fs.existsSync(path.join(root,'README.ru.md'))) errors.push('Russian README is missing.');
if (!fs.existsSync(path.join(root,'SECURITY.ru.md'))) errors.push('Russian security policy is missing.');
if (!fs.existsSync(path.join(root,'LICENSE'))) errors.push('Project license is missing.');
if (!fs.existsSync(path.join(root,'LICENSE.ru.md'))) errors.push('Russian project license is missing.');
if (!html.includes('id="aeon-license-link"')) errors.push('Project license link is missing from the website footer.');
if (!html.includes("licenseLink.href = language === 'en' ? 'LICENSE' : 'LICENSE.ru.md'")) errors.push('Project license link does not follow the selected language.');
if (!html.includes('id="aeon-stable-header-layout"')) errors.push('Stable responsive header layout is missing.');
const stableHeaderStart = html.indexOf('<style id="aeon-stable-header-layout">');
const stableHeaderEnd = html.indexOf('</style>',stableHeaderStart);
const stableHeader = stableHeaderStart >= 0 && stableHeaderEnd > stableHeaderStart ? html.slice(stableHeaderStart,stableHeaderEnd) : '';
if (!stableHeader.includes('flex-wrap: nowrap') || !stableHeader.includes('min-height: 116px')) errors.push('Desktop header layout must reserve a stable single-row height.');

if (errors.length) {
    for (const error of errors) console.error('FAIL ' + error);
    process.exitCode = 1;
} else {
    console.log('Quality checks passed.');
    console.log('Inline JavaScript blocks: ' + checkedScripts);
    console.log('HTML IDs: ' + ids.length + ' unique');
    console.log('Local references: ' + new Set(localReferences).size + ' verified');
}
